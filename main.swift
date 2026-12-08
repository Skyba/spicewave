import AppKit
import AudioToolbox
import CoreAudio
import Network
import Security
import SystemConfiguration
import WebKit

let port: UInt16 = 8787
let frameSamples = 1024
let maxBody = 65536

// Access key: the stream is the Mac's sound, so only devices given the link may read it.
let key: String = {
    if let k = UserDefaults.standard.string(forKey: "key") { return k }
    var b = [UInt8](repeating: 0, count: 12)
    guard SecRandomCopyBytes(kSecRandomDefault, b.count, &b) == errSecSuccess else { fatalError("no random bytes") }
    let k = b.map { String(format: "%02x", $0) }.joined()
    UserDefaults.standard.set(k, forKey: "key")
    return k
}()

func check(_ s: OSStatus, _ what: String) -> Bool {
    if s != noErr { NSLog("Spicewave: %@ failed (%d)", what, s) }
    return s == noErr
}

// MARK: - System audio

final class SystemAudio {
    private var left = [Float](repeating: 0, count: frameSamples)
    private var right = [Float](repeating: 0, count: frameSamples)
    private var pos = 0
    private var lastInput = 0.0
    private let lock = NSLock()
    private let queue = DispatchQueue(label: "audio", qos: .userInteractive)

    private var tap = AudioObjectID(kAudioObjectUnknown)
    private var aggregate = AudioObjectID(kAudioObjectUnknown)
    private var proc: AudioDeviceIOProcID?

    private var outputAddress = AudioObjectPropertyAddress(
        mSelector: kAudioHardwarePropertyDefaultOutputDevice,
        mScope: kAudioObjectPropertyScopeGlobal, mElement: kAudioObjectPropertyElementMain)

    init() {
        start()
        // Headset connected or removed: rebuild the tap on the new output.
        AudioObjectAddPropertyListenerBlock(AudioObjectID(kAudioObjectSystemObject), &outputAddress, .main) { [weak self] _, _ in
            self?.stop()
            self?.start()
        }
    }

    private func start() {
        let desc = CATapDescription(stereoGlobalTapButExcludeProcesses: [])
        desc.isPrivate = true
        desc.muteBehavior = .unmuted
        guard check(AudioHardwareCreateProcessTap(desc, &tap), "create tap") else { return }
        // Tap only, no hardware device inside: a Bluetooth headset would otherwise switch to call mode.
        let config: [String: Any] = [
            kAudioAggregateDeviceNameKey: "Spicewave",
            kAudioAggregateDeviceUIDKey: UUID().uuidString,
            kAudioAggregateDeviceIsPrivateKey: true,
            kAudioAggregateDeviceTapAutoStartKey: false,
            kAudioAggregateDeviceTapListKey: [[kAudioSubTapUIDKey: desc.uuid.uuidString]],
        ]
        guard check(AudioHardwareCreateAggregateDevice(config as CFDictionary, &aggregate), "create aggregate device") else { stop(); return }
        guard check(AudioDeviceCreateIOProcIDWithBlock(&proc, aggregate, queue, { [weak self] _, input, _, _, _ in
            self?.receive(input)
        }), "create IO proc") else { stop(); return }
        if !check(AudioDeviceStart(aggregate, proc), "start audio") { stop() }
    }

    private func stop() {
        if aggregate != kAudioObjectUnknown {
            if let proc {
                AudioDeviceStop(aggregate, proc)
                AudioDeviceDestroyIOProcID(aggregate, proc)
            }
            AudioHardwareDestroyAggregateDevice(aggregate)
        }
        if tap != kAudioObjectUnknown { AudioHardwareDestroyProcessTap(tap) }
        proc = nil
        aggregate = AudioObjectID(kAudioObjectUnknown)
        tap = AudioObjectID(kAudioObjectUnknown)
    }

    private func receive(_ input: UnsafePointer<AudioBufferList>) {
        let buffers = UnsafeMutableAudioBufferListPointer(UnsafeMutablePointer(mutating: input))
        guard let first = buffers.first, let a = first.mData?.assumingMemoryBound(to: Float.self) else { return }
        let channels = Int(first.mNumberChannels)
        let count = Int(first.mDataByteSize) / MemoryLayout<Float>.size / channels
        // Interleaved stereo in one buffer, or one buffer per channel.
        let b = buffers.count > 1 ? buffers[1].mData?.assumingMemoryBound(to: Float.self) : nil
        lock.lock()
        for i in 0..<count {
            left[pos] = a[i * channels]
            right[pos] = b.map { $0[i * channels] } ?? a[i * channels + (channels > 1 ? 1 : 0)]
            pos = (pos + 1) % frameSamples
        }
        lastInput = CACurrentMediaTime()
        lock.unlock()
    }

    /// Send time in ms (Float64), then 1024 bytes each of mono, left, right, centred on 128.
    func frame() -> Data {
        func byte(_ v: Float) -> UInt8 { UInt8(max(0, min(255, 128 + v * 128))) }
        let now = CACurrentMediaTime()
        var ms = now * 1000
        var out = Data(bytes: &ms, count: 8)
        var bytes = [UInt8](repeating: 128, count: frameSamples * 3)
        lock.lock()
        if now - lastInput < 0.2 {
            for i in 0..<frameSamples {
                let l = left[(pos + i) % frameSamples], r = right[(pos + i) % frameSamples]
                bytes[i] = byte((l + r) / 2)
                bytes[frameSamples + i] = byte(l)
                bytes[2 * frameSamples + i] = byte(r)
            }
        }
        lock.unlock()
        out.append(contentsOf: bytes)
        return out
    }
}

// MARK: - Server

func wifiAddress() -> String? {
    var list: UnsafeMutablePointer<ifaddrs>?
    guard getifaddrs(&list) == 0 else { return nil }
    defer { freeifaddrs(list) }
    var p = list
    while let i = p {
        p = i.pointee.ifa_next
        guard let addr = i.pointee.ifa_addr, addr.pointee.sa_family == UInt8(AF_INET) else { continue }
        guard String(cString: i.pointee.ifa_name) == "en0" else { continue }
        var host = [CChar](repeating: 0, count: Int(NI_MAXHOST))
        if getnameinfo(addr, socklen_t(addr.pointee.sa_len), &host, socklen_t(host.count), nil, 0, NI_NUMERICHOST) == 0 {
            return String(cString: host)
        }
    }
    return nil
}

final class Server {
    private final class Client {
        let conn: NWConnection
        var inFlight = 0
        init(_ c: NWConnection) { conn = c }
    }

    private let audio: SystemAudio
    private let queue = DispatchQueue(label: "server", qos: .userInteractive)
    private let listener: NWListener
    private var listeners: [ObjectIdentifier: Client] = [:]
    private var timer: DispatchSourceTimer?

    init(audio: SystemAudio) throws {
        self.audio = audio
        let tcp = NWProtocolTCP.Options()
        tcp.noDelay = true
        tcp.enableKeepalive = true
        let params = NWParameters(tls: nil, tcp: tcp)
        params.allowLocalEndpointReuse = true
        listener = try NWListener(using: params, on: NWEndpoint.Port(rawValue: port)!)
        listener.newConnectionHandler = { [unowned self] c in
            c.start(queue: queue)
            read(c, Data())
        }
        listener.stateUpdateHandler = { state in
            guard case .failed(let error) = state else { return }
            DispatchQueue.main.async {
                let a = NSAlert()
                a.messageText = "Spicewave could not open port \(port)"
                a.informativeText = error.localizedDescription
                a.runModal()
                NSApp.terminate(nil)
            }
        }
        listener.start(queue: queue)

        let t = DispatchSource.makeTimerSource(flags: .strict, queue: queue)
        t.schedule(deadline: .now(), repeating: .microseconds(16_667), leeway: .milliseconds(1))
        t.setEventHandler { [unowned self] in broadcast() }
        t.resume()
        timer = t
    }

    /// Last time someone was watching: a browser tab in view, or the relay serving a paired device.
    private(set) var lastWatched = Date()

    private func broadcast() {
        if listeners.isEmpty { return }
        lastWatched = Date()
        let data = audio.frame()
        // A slow client skips frames instead of building up lag.
        for c in listeners.values where c.inFlight < 4 {
            c.inFlight += 1
            c.conn.send(content: data, completion: .contentProcessed { _ in c.inFlight -= 1 })
        }
    }

    private func read(_ c: NWConnection, _ buffer: Data) {
        c.receive(minimumIncompleteLength: 1, maximumLength: 8192) { [unowned self] data, _, done, error in
            let all = buffer + (data ?? Data())
            if let end = all.range(of: Data("\r\n\r\n".utf8)) {
                let head = String(decoding: all[..<end.lowerBound], as: UTF8.self)
                let body = all[end.upperBound...]
                let length = head.split(separator: "\r\n").first { $0.lowercased().hasPrefix("content-length:") }
                    .flatMap { Int($0.dropFirst(15).trimmingCharacters(in: .whitespaces)) } ?? 0
                if length < 0 || length > maxBody { return send(c, 413) }
                if body.count >= length { return respond(c, head, Data(body.prefix(length))) }
            }
            if done || error != nil || all.count > 16384 + maxBody {
                c.cancel()
            } else {
                read(c, all)
            }
        }
    }

    private func respond(_ c: NWConnection, _ request: String, _ body: Data) {
        let parts = request.split(separator: "\r\n").first?.split(separator: " ") ?? []
        guard parts.count >= 2, parts[0] == "GET" || parts[0] == "POST", let url = URLComponents(string: String(parts[1])) else { return send(c, 400) }
        let allowed = url.queryItems?.first { $0.name == "k" }?.value == key

        if parts[0] == "POST" && url.path != "/state" { return send(c, 405) }

        switch url.path {
        case "/state":
            // Favorites and settings, shared by every device. A POST merges its keys; null removes one.
            guard allowed else { return send(c, 403) }
            var state = UserDefaults.standard.dictionary(forKey: "state") ?? [:]
            if parts[0] == "POST" {
                guard let patch = (try? JSONSerialization.jsonObject(with: body)) as? [String: Any],
                      patch.values.allSatisfy({ $0 is NSNull || $0 is NSNumber }) else { return send(c, 400) }
                for (k, v) in patch { state[k] = v is NSNull ? nil : v }
                guard state.count <= 1000 else { return send(c, 413) }
                UserDefaults.standard.set(state, forKey: "state")
            }
            send(c, 200, try? JSONSerialization.data(withJSONObject: state), "application/json")
        case "/audio":
            guard allowed else { return send(c, 403) }
            let client = Client(c)
            let id = ObjectIdentifier(client)
            c.stateUpdateHandler = { [unowned self] s in
                switch s {
                case .failed, .cancelled: listeners[id] = nil
                default: break
                }
            }
            // Nothing more is expected from the client; a read ends when it goes away.
            c.receive(minimumIncompleteLength: 1, maximumLength: 1) { _, _, _, _ in c.cancel() }
            let head = "HTTP/1.1 200 OK\r\nContent-Type: application/octet-stream\r\nX-Content-Type-Options: nosniff\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n"
            c.send(content: Data(head.utf8), completion: .contentProcessed { _ in })
            listeners[id] = client
        case "/info":
            guard allowed else { return send(c, 403) }
            let name = (SCDynamicStoreCopyLocalHostName(nil) as String?).map { "\($0).local" }
            let urls = [wifiAddress(), name].compactMap { $0 }.map { "http://\($0):\(port)/?k=\(key)" }
            send(c, 200, try? JSONEncoder().encode(urls), "application/json")
        default:
            let files = ["/": "index.html", "/off.html": "", "/meadow.jpg": "", "/qrcode.js": "", "/butterchurn.min.js": "", "/butterchurnPresets.min.js": "", "/butterchurnPresetsExtra.min.js": "", "/build-scenes.js": "", "/history-scenes.js": ""]
            guard let f = files[url.path] else { return send(c, 404) }
            let name = f.isEmpty ? String(url.path.dropFirst()) : f
            let data = try? Data(contentsOf: Bundle.main.resourceURL!.appendingPathComponent("web/\(name)"))
            send(c, 200, data, name.hasSuffix("js") ? "text/javascript" : name.hasSuffix("jpg") ? "image/jpeg" : "text/html; charset=utf-8")
        }
    }

    private func send(_ c: NWConnection, _ status: Int, _ body: Data? = nil, _ type: String = "text/plain") {
        let body = body ?? Data("\(status)".utf8)
        let head = "HTTP/1.1 \(status) -\r\nContent-Type: \(type)\r\nContent-Length: \(body.count)\r\nCache-Control: no-cache\r\nReferrer-Policy: no-referrer\r\nConnection: close\r\n\r\n"
        c.send(content: Data(head.utf8) + body, isComplete: true, completion: .contentProcessed { _ in c.cancel() })
    }
}

// MARK: - App

final class AppDelegate: NSObject, NSApplicationDelegate, WKNavigationDelegate, NSWindowDelegate {
    var server: Server?
    var activity: NSObjectProtocol?
    var relay: WKWebView?
    var window: NSWindow?

    func applicationDidFinishLaunching(_ n: Notification) {
        let menu = NSMenu(), item = NSMenuItem()
        item.submenu = NSMenu()
        item.submenu!.addItem(withTitle: "Show window", action: #selector(showWindow), keyEquivalent: "n")
        item.submenu!.addItem(withTitle: "Open in browser", action: #selector(openPage), keyEquivalent: "o")
        item.submenu!.addItem(withTitle: "Quit Spicewave", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        menu.addItem(item)
        NSApp.mainMenu = menu

        activity = ProcessInfo.processInfo.beginActivity(options: [.userInitiatedAllowingIdleSystemSleep, .latencyCritical], reason: "Streaming sound levels")
        do {
            server = try Server(audio: SystemAudio())
            startRelay()
            showWindow()
            // Nobody has watched for 10 minutes: quit, so nothing keeps running. Opening the app again brings it back.
            Timer.scheduledTimer(withTimeInterval: 30, repeats: true) { [weak self] _ in
                if let s = self?.server, Date().timeIntervalSince(s.lastWatched) > 600 { NSApp.terminate(nil) }
            }
        } catch {
            NSAlert(error: error).runModal()
            NSApp.terminate(nil)
        }
    }

    // A hidden copy of the page sends the sound to paired iPads and phones, so no browser tab has to stay open.
    func startRelay() {
        let config = WKWebViewConfiguration()
        config.preferences.inactiveSchedulingPolicy = .none
        relay = WKWebView(frame: NSRect(x: 0, y: 0, width: 400, height: 300), configuration: config)
        relay!.navigationDelegate = self
        loadRelay()
    }

    func loadRelay() {
        relay?.load(URLRequest(url: URL(string: "http://localhost:\(port)/?k=\(key)&relay=1")!))
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { loadRelay() }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        DispatchQueue.main.asyncAfter(deadline: .now() + 5) { self.loadRelay() }
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        DispatchQueue.main.asyncAfter(deadline: .now() + 5) { self.loadRelay() }
    }

    // The visuals in a window of their own. Closing it frees its memory; the relay keeps serving paired devices.
    @objc func showWindow() {
        if window == nil {
            let config = WKWebViewConfiguration()
            config.preferences.isElementFullscreenEnabled = true
            let view = WKWebView(frame: .zero, configuration: config)
            view.load(URLRequest(url: URL(string: "http://localhost:\(port)/?k=\(key)")!))
            let w = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 1100, height: 700), styleMask: [.titled, .closable, .miniaturizable, .resizable], backing: .buffered, defer: false)
            w.title = "Spicewave"
            w.isReleasedWhenClosed = false
            w.collectionBehavior = .fullScreenPrimary
            w.contentView = view
            w.delegate = self
            w.setFrameAutosaveName("Spicewave")
            if !w.setFrameUsingName("Spicewave") { w.center() }
            window = w
        }
        window!.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
    }

    func windowWillClose(_ n: Notification) {
        window?.contentView = nil
        window = nil
    }

    // Clicking the Dock icon brings the window back.
    func applicationShouldHandleReopen(_ app: NSApplication, hasVisibleWindows: Bool) -> Bool {
        showWindow()
        return false
    }

    // The "Open in the Spicewave app" button on bps.basilev.com, which also starts the app if needed.
    func application(_ app: NSApplication, open urls: [URL]) { showWindow() }

    @objc func openPage() {
        NSWorkspace.shared.open(URL(string: "http://localhost:\(port)/?k=\(key)")!)
    }
}

let delegate = AppDelegate()
NSApplication.shared.setActivationPolicy(.regular)
NSApp.delegate = delegate
NSApp.run()
