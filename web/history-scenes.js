// History scenes: replays of moments in computing, built from the surviving records and paced to the focus block
// (or played in a loop when the pomodoro is off).
// - Apollo 11: the air-to-ground and onboard transcript of the powered descent (Apollo Lunar Surface Journal, NASA)
//   and the Luminary 099 flight code; both public domain. The DSKY shows what the transcript reports.
// - Bitcoin: block 0 exactly as mined; every hash on screen is computed live from its real header.
// - Linux: the linux-0.01 sources as published on kernel.org; the make run is rebuilt from its Makefiles.
// - Mars Pathfinder: a reconstruction of the 1997 resets from the published accounts; the scheduling is simulated.

// Data: Apollo 11 transcript lines [seconds after 102:32:22, speaker, onboard, text], Luminary 099 code excerpts,
// linux-0.01 excerpts and its make run.
const hApolloTalk = [[0, "ARMSTRONG", 1, "Okay! What else is left to do here?"], [3, "ALDRIN", 1, "Engine Arm, Descent. 40 seconds."], [12, "ARMSTRONG", 1, "Is the camera running?"], [13, "ALDRIN", 1, "Camera's running."], [28, "ARMSTRONG", 1, "Okay, the override at 5 seconds. Descent armed."], [41, "ALDRIN", 0, "Altitude light's on."], [43, "ARMSTRONG", 1, "Proceed."], [46, "ALDRIN", 0, "Proceed. One, Zero."], [49, "ARMSTRONG", 1, "Ignition."], [49, "ALDRIN", 0, "Ignition. 10 percent"], [57, "ARMSTRONG", 1, "Just about on time."], [63, "ALDRIN", 1, "Light is on. 24, 25, 26, Throttle up. Looks good!"], [79, "DUKE", 0, "Columbia, Houston. We've lost them. Tell them to go aft Omni. Over."], [82, "ARMSTRONG", 1, "Okay."], [89, "COLLINS", 0, "They'd like to use the Omni."], [99, "ALDRIN", 1, "Okay, we're reading you relayed to us, Mike."], [103, "COLLINS", 0, "Say again, Neil?"], [105, "ALDRIN", 0, "I'll leave it in Slew."], [107, "ARMSTRONG", 0, "Relay to us."], [108, "ALDRIN", 1, "See if they have got me now. I've got good signal strength in Slew."], [111, "COLLINS", 0, "Okay. You should have him now, Houston."], [114, "DUKE", 0, "Eagle, we got you now. It's looking good. Over. Eagle …"], [120, "ALDRIN", 0, "Okay, rate of descent looks good."], [123, "DUKE", 0, "Eagle, Houston. Everything's looking good here. Over."], [127, "ALDRIN", 0, "Roger. Copy."], [132, "DUKE", 0, "Eagle, Houston. After yaw-around, angles: S-band pitch, minus 9, yaw plus 18."], [149, "ALDRIN", 0, "Copy."], [153, "ARMSTRONG", 1, "Okay. Two minutes; going good."], [159, "ALDRIN", 0, "AGS and PGNS agree very closely."], [165, "ARMSTRONG", 1, "RCS is good. No flags. DPS pressure is good."], [168, "DUKE", 0, "Roger."], [172, "ALDRIN", 0, "Data, On. Altitude's a little high."], [186, "ARMSTRONG", 1, "Okay, what do you want? Let's get … Want to get rid of this radar?"], [195, "ALDRIN", 1, "Yeah."], [196, "ARMSTRONG", 1, "You're Slew? Okay."], [204, "ALDRIN", 0, "Houston. I'm getting a little fluctuation in the AC voltage now."], [210, "DUKE", 0, "Roger."], [212, "ALDRIN", 0, "Could be our meter, maybe, huh?"], [214, "DUKE", 0, "Standby. Looking good to us. You're still looking good at 3 … Coming up 3 minutes."], [229, "ARMSTRONG", 1, "Okay, we went by the three-minute point early. We're long."], [231, "ALDRIN", 0, "Rate of descent looking real good. Altitude's right about on."], [236, "ARMSTRONG", 0, "Our position checks down range show us to be a little long."], [239, "DUKE", 0, "Roger. Copy."], [242, "ALDRIN", 0, "AGS is showing about 2 feet per second greater rate."], [253, "ARMSTRONG", 0, "Mark. I show us to be … Stand by."], [261, "ALDRIN", 0, "Altitude rate looks right down the groove."], [264, "ARMSTRONG", 1, "Roger, about 3 seconds long. Rolling over. Okay, now watch that signal strength."], [278, "ALDRIN", 0, "Well, I think it's going to drop."], [281, "ARMSTRONG", 1, "You know, I tell you. This is much harder to do than it was …"], [289, "ALDRIN", 1, "Keep it going."], [296, "DUKE", 0, "Eagle, Houston …"], [296, "ALDRIN", 0, "Okay, Houston; the ED Batts are Go …"], [297, "DUKE", 0, "… You are Go to continue …"], [297, "ALDRIN", 0, "… at 4 minutes."], [300, "DUKE", 0, "Roger. You are Go. You are Go to continue powered descent. You are Go to continue powered descent."], [308, "ALDRIN", 0, "Roger."], [313, "DUKE", 0, "And, Eagle, Houston. We've got data dropout. You're still looking good."], [325, "ARMSTRONG", 1, "How do you look, over there?"], [327, "ALDRIN", 1, "Okay"], [342, "ALDRIN", 0, "Okay. We got good lock-on."], [347, "ARMSTRONG", 1, "We got a lock-on?"], [349, "ALDRIN", 0, "Yeah. Altitude light's out. Delta-H is minus 2,900."], [356, "DUKE", 0, "Roger. We copy."], [358, "ALDRIN", 0, "Got the Earth straight out our front window."], [359, "ARMSTRONG", 0, "Sure do. Houston, you're looking at our Delta-H."], [363, "DUKE", 0, "That's affirmative."], [364, "ARMSTRONG", 0, "Program Alarm."], [366, "DUKE", 0, "It's looking good to us. Over."], [368, "ARMSTRONG", 0, "It's a 1202."], [370, "ALDRIN", 0, "1202."], [380, "ARMSTRONG", 1, "What is it? Let's incorporate. Give us a reading on the 1202 Program Alarm."], [391, "DUKE", 0, "Roger. We got you … We're Go on that alarm."], [397, "ARMSTRONG", 0, "Roger. 330."], [399, "DUKE", 0, "6 plus 25. Throttle down …"], [400, "ALDRIN", 0, "Okay. Looks like about 820 …"], [401, "DUKE", 0, "… 6 plus 25, throttle down."], [404, "ALDRIN", 0, "Roger. Copy."], [406, "ARMSTRONG", 0, "6 plus 25."], [412, "ALDRIN", 0, "Same alarm, and it appears to come up when we have a 16/68 up."], [415, "DUKE", 0, "Roger. Copy."], [418, "DUKE", 0, "Eagle, Houston. We'll monitor your Delta-H."], [419, "ARMSTRONG", 1, "Were we … Was it coming down?"], [422, "ALDRIN", 0, "Yes, it's coming down beautifully."], [426, "DUKE", 0, "Delta-H …"], [427, "ARMSTRONG", 0, "Roger, it looks good now."], [428, "DUKE", 0, "Roger. Delta-H is looking good to us."], [432, "ALDRIN", 0, "Wow! Throttle down …"], [433, "ARMSTRONG", 0, "Throttle down on time."], [434, "DUKE", 0, "Roger. We copy throttle down …"], [436, "ALDRIN", 0, "You can feel it in here when it throttles down. Better than the simulator."], [440, "DUKE", 0, "Rog."], [446, "ALDRIN", 0, "AGS and PGNS look real close."], [448, "ARMSTRONG", 1, "Okay. No flags. RCS is good. DPS is good. Pressure … Okay."], [466, "DUKE", 0, "At 7 minutes, you're looking great to us, Eagle."], [471, "ALDRIN", 0, "Okay. I'm still on Slew so we may tend to lose as we gradually pitch over. Let me try Auto again now and see what happens."], [479, "DUKE", 0, "Roger."], [482, "DUKE", 0, "Roger. We got good data."], [485, "ARMSTRONG", 1, "Okay, 7:30 coming up. Should be … tad long."], [505, "ARMSTRONG", 1, "And I have the window."], [507, "DUKE", 0, "Eagle, Houston. It's Descent 2 fuel to Monitor. Over."], [513, "ARMSTRONG", 0, "Going to 2. Coming up on 8 minutes."], [519, "ALDRIN", 0, "Give us an estimated switchover time please, Houston."], [523, "DUKE", 0, "Roger. Standby. You're looking great at 8 minutes."], [528, "ALDRIN", 0, "You're at 7000. Looking good."], [530, "DUKE", 0, "Eagle, you've got 30 seconds to P64."], [537, "ALDRIN", 0, "Roger."], [545, "DUKE", 0, "Eagle, Houston. Coming up 8:30; you're looking great."], [553, "ARMSTRONG", 0, "P64."], [555, "DUKE", 0, "We copy."], [569, "ARMSTRONG", 1, "Okay. 5000. 100 feet per second is good. Going to check my attitude control. Attitude control is good"], [569, "DUKE", 0, "Eagle, you're looking great. Coming up 9 minutes."], [583, "ARMSTRONG", 0, "Manual attitude control is good."], [586, "DUKE", 0, "Roger. Copy. Eagle, Houston. You're Go for landing. Over."], [591, "ARMSTRONG", 1, "Okay. 3000 at 70."], [595, "ALDRIN", 0, "Roger. Understand. Go for landing. 3000 feet."], [597, "DUKE", 0, "Copy."], [597, "ALDRIN", 0, "Program Alarm. 1201"], [602, "ARMSTRONG", 0, "1201. Okay, 2000 at 50."], [603, "DUKE", 0, "Roger. 1201 alarm. We're Go. Same type. We're Go."], [609, "ALDRIN", 0, "2000 feet. 2000 feet."], [610, "ARMSTRONG", 0, "Give me an LPD."], [613, "DUKE", 0, "Roger."], [615, "ARMSTRONG", 1, "47. That's not a bad looking area. Okay. 1000 at 30 is good. What's LPD?"], [619, "DUKE", 0, "Eagle, looking great. You're Go. Roger. 1202. We copy it."], [639, "ALDRIN", 0, "35 degrees. 35 degrees. 750. Coming down at 23."], [645, "ARMSTRONG", 1, "Okay."], [645, "ALDRIN", 0, "700 feet, 21 down, 33 degrees."], [648, "ARMSTRONG", 1, "Pretty rocky area."], [649, "ALDRIN", 0, "600 feet, down at 19."], [653, "ARMSTRONG", 1, "I'm going to …"], [654, "ALDRIN", 0, "540 feet, down at … 30. Down at 15."], [664, "ALDRIN", 0, "Okay, 400 feet, down at 9. 58 forward."], [670, "ARMSTRONG", 1, "No problem."], [671, "ALDRIN", 0, "350 feet, down at 4."], [673, "ALDRIN", 0, "330, three and a half down."], [680, "ALDRIN", 0, "Okay, you're pegged on horizontal velocity."], [684, "ALDRIN", 0, "300 feet, down 3 1/2, 47 forward. Slow it up."], [690, "ALDRIN", 0, "1 1/2 down. Ease her down. 270."], [696, "ARMSTRONG", 0, "Okay, how's the fuel?"], [698, "ALDRIN", 0, "Eight percent."], [700, "ARMSTRONG", 1, "Okay. Here's a … Looks like a good area here."], [702, "ALDRIN", 0, "I got the shadow out there."], [705, "ALDRIN", 0, "250, down at 2 1/2, 19 forward."], [711, "ALDRIN", 0, "Altitude velocity lights."], [714, "ALDRIN", 0, "3 1/2 down, 220 feet, 13 forward."], [721, "ALDRIN", 0, "11 forward. Coming down nicely."], [723, "ARMSTRONG", 1, "Gonna be right over that crater."], [722, "ALDRIN", 0, "200 feet, 4 1/2 down."], [724, "ALDRIN", 0, "5 1/2 down."], [727, "ARMSTRONG", 1, "I got a good spot."], [729, "ALDRIN", 0, "160 feet, 6 1/2 down."], [731, "ALDRIN", 0, "5 1/2 down, 9 forward. You're looking good."], [738, "ALDRIN", 0, "120 feet."], [743, "ALDRIN", 0, "100 feet, 3 1/2 down, 9 forward. Five percent. Quantity light."], [752, "ALDRIN", 0, "Okay. 75 feet. And it's looking good. Down a half, 6 forward."], [760, "DUKE", 0, "60 seconds."], [762, "ALDRIN", 0, "Velocity light's on."], [766, "ALDRIN", 0, "60 feet, down 2 1/2. 2 forward. 2 forward. That's good."], [775, "ALDRIN", 0, "40 feet, down 2 1/2. Picking up some dust."], [779, "ALDRIN", 0, "30 feet, 2 1/2 down. Shadow."], [783, "ALDRIN", 0, "4 forward. 4 forward. Drifting to the right a little. 20 feet, down a half."], [789, "DUKE", 0, "30 seconds."], [790, "ALDRIN", 0, "Drifting forward just a little bit; that's good."], [798, "ALDRIN", 0, "Contact Light."], [801, "ARMSTRONG", 1, "Shutdown"], [802, "ALDRIN", 0, "Okay. Engine Stop."], [803, "ALDRIN", 0, "ACA out of Detent."], [804, "ARMSTRONG", 0, "Out of Detent. Auto."], [805, "ALDRIN", 0, "Mode Control, both Auto. Descent Engine Command Override, Off. Engine Arm, Off. 413 is in."], [815, "DUKE", 0, "We copy you down, Eagle."], [816, "ARMSTRONG", 0, "Engine arm is off. Houston, Tranquility Base here. The Eagle has landed."], [824, "DUKE", 0, "Roger, Twan … Tranquility. We copy you on the ground. You got a bunch of guys about to turn blue. We're breathing again. Thanks a lot."], [834, "ALDRIN", 0, "Thank you."], [836, "DUKE", 0, "You're looking good here."], [841, "ARMSTRONG", 0, "Okay. Let's get on with it. Okay. We're going to be busy for a minute."]];
const hApolloCode = {"ign": ["# BURN, BABY, BURN -- MASTER IGNITION ROUTINE", "", "                BANK    36", "                SETLOC  P40S", "                BANK", "                EBANK=  WHICH", "                COUNT*  $$/P40", "", "# THE MASTER IGNITION ROUTINE IS DESIGNED FOR USE BY THE FOLLOWING LEM PROGRAMS:  P12, P40, P42, P61, P63.", "# IT PERFORMS ALL FUNCTIONS IMMEDIATELY ASSOCIATED WITH APS OR DPS IGNITION:  IN PARTICULAR, EVERYTHING LYING", "# BETWEEN THE PRE-IGNITION TIME CHECK -- ARE WE WITHIN 45 SECONDS OF TIG? -- AND TIG + 26 SECONDS, WHEN DPS", "# PROGRAMS THROTTLE UP.", "#", "# VARIATIONS AMONG PROGRAMS ARE ACCOMODATED BY MEANS OF TABLES CONTAINING CONSTANTS (FOR AVEGEXIT, FOR", "# WAITLIST, FOR PINBALL) AND TCF INSTRUCTIONS.  USERS PLACE THE ADRES OF THE HEAD OF THE APPROPRIATE TABLE", "# (OF P61TABLE FOR P61LM, FOR EXAMPLE) IN ERASABLE REGISTER `WHICH' (E4).  THE IGNITION ROUTINE THEN INDEXES BY", "# WHICH TO OBTAIN OR EXECUTE THE PROPER TABLE ENTRY.  THE IGNITION ROUTINE IS INITIATED BY A TCF BURNBABY,", "# THROUGH BANKJUMP IF NECESSARY.  THERE IS NO RETURN.", "#", "# THE MASTER IGNITION ROUTINE WAS CONCEIVED AND EXECUTED, AND (NOTA BENE) IS MAINTAINED BY ADLER AND EYLES.", "#", "#                  HONI SOIT QUI MAL Y PENSE", "#", "#       ***********************************************", "#               TABLES FOR THE IGNITION ROUTINE", "#       ***********************************************", "#", "#                       NOLI SE TANGERE", "", "P12TABLE        VN      0674            # (0)", "                TCF     ULLGNOT         # (1)", "", "#       *********************************", "#       GENERAL PURPOSE IGNITION ROUTINES", "#       *********************************", "", "BURNBABY        TC      PHASCHNG        # GROUP 4 RESTARTS HERE", "                OCT     04024", "", "                CAF     ZERO            # EXTIRPATE JUNK LEFT IN DVTOTAL", "                TS      DVTOTAL", "                TS      DVTOTAL +1", "", "                TC      BANKCALL        # P40AUTO MUST BE BANKCALLED EVEN FROM ITS", "                CADR    P40AUTO         # OWN BANK TO SET UP RETURN PROPERLY", "", "B*RNB*B*        EXTEND", "                DCA     TIG             # STORE NOMINAL TIG FOR OBLATENESS COMP.", "                DXCH    GOBLTIME        # AND FOR P70 OR P71.", "", "                INHINT", "                TC      IBNKCALL", "                CADR    ENGINOF3", "                RELINT", "", "                INDEX   WHICH", "                TCF     5", "", "P42SPOT         =       P40SPOT         # (5)", "P12SPOT         =       P40SPOT         # (5)", "P63SPOT         =       P41SPOT         # (5)   IN P63 CLOKTASK ALREADY GOING", "P40SPOT         CS      CNTDNDEX        # (5)", "                TC      BANKCALL        # MUST BE BANKCALLED FOR GENERALIZED", "                CADR    STCLOK2         #       RETURN", "P41SPOT         TC      INTPRET         # (5)", "                DLOAD   DSU", "                        TIG", "                        D29.9SEC", "                STCALL  TDEC1", "                        INITCDUW", "                BOFF    CALL", "                        MUNFLAG", "                        GOMIDAV", "                        CSMPREC", "                VLOAD   MXV", "                        VATT1", "                        REFSMMAT"], "p63": ["# the Museum.  Many thanks to both.  The images (with suitable reduction", "# in storage size and consequent reduction in image quality as well) are", "# available online at www.ibiblio.org/apollo.  If for some reason you", "# find that the images are illegible, contact me at info@sandroid.org", "# about getting access to the (much) higher-quality images which Paul", "# actually created.", "#", "# Notations on the hardcopy document read, in part:", "#", "#       Assemble revision 001 of AGC program LMY99 by NASA 2021112-061", "#       16:27 JULY 14, 1969", "", "                EBANK=  E2DPS", "                COUNT*  $$/F2DPS", "", "# ********************************************************", "# LUNAR LANDING FLIGHT SEQUENCE TABLES", "# ********************************************************", "", "# FLIGHT SEQUENCE TABLES ARE ARRANGED BY FUNCTION.  THEY ARE REFERENCED USING AS AN INDEX THE REGISTER WCHPHASE:", "#       WCHPHASE = -1 ---> IGNALG", "#       WCHPHASE =  0 ---> BRAKQUAD", "#       WCHPHASE =  1 ---> APPRQUAD", "#       WCHPHASE =  2 ---> VERTICAL", "", "#*********************************************************", "", "# ROUTINES FOR STARTING NEW GUIDANCE PHASES:", "", "                TCF     TTFINCR         # IGNALG", "NEWPHASE        TCF     TTFINCR         # BRAKQUAD", "                TCF     STARTP64        # APPRQUAD", "                TCF     P65START        # VERTICAL", "", "# PRE-GUIDANCE COMPUTATIONS:", "", "                TCF     CALCRGVG        # IGNALG", "PREGUIDE        TCF     RGVGCALC        # BRAKQUAD", "                TCF     REDESIG         # APPRQUAD", "                TCF     RGVGCALC        # VERTICAL", "", "# GUIDANCE EQUATIONS:", "", "                TCF     TTF/8CL         # IGNALG", "WHATGUID        TCF     TTF/8CL         # BRAKQUAD", "                TCF     TTF/8CL         # APPRQUAD", "                TCF     VERTGUID        # VERTICAL", "", "# POST GUIDANCE EQUATION COMPUTATIONS:", "", "                TCF     CGCALC          # IGNALG", "AFTRGUID        TCF     CGCALC          # BRAKQUAD", "                TCF     CGCALC          # APPRQUAD", "                TCF     STEER?          # VERTICAL", "", "# WINDOW VECTOR COMPUTATIONS:", "", "                TCF     EXGSUB          # IGNALG", "WHATEXIT        TCF     EXBRAK          # BRAKQUAD", "                TCF     EXNORM          # APPRQUAD", "", "# DISPLAY ROUTINES:", "", "WHATDISP        TCF     P63DISPS        # BRAKQUAD", "                TCF     P64DISPS        # APPRQUAD", "                TCF     VERTDISP        # VERTICAL", "", "# ALARM ROUTINE FOR TTF COMPUTATION:", "", "                TCF     1406P00         # IGNALG", "WHATALM         TCF     1406ALM         # BRAKQUAD", "                TCF     1406ALM         # APPRQUAD", "", "# INDICES FOR REFERENCING TARGET PARAMETERS", "", "                OCT     0               # IGNALG", "TARGTDEX        OCT     0               # BRAKQUAD", "                OCT     34              # APPRQUAD", "", "#************************************************************************", "# ENTRY POINTS:  ?GUIDSUB FOR THE IGNITION ALGORITHM, LUNLAND FOR SERVOUT", "#************************************************************************", "", "# IGNITION ALGORITHM ENTRY:  DELIVERS N PASSES OF QUADRATIC GUIDANCE", "", "?GUIDSUB        EXIT", "                CAF     TWO             # N = 3", "                TS      NGUIDSUB", "                TCF     GUILDRET +2", "", "GUIDSUB         TS      NGUIDSUB        # ON SUCCEEDING PASSES SKIP TTFINCR", "                TCF     CALCRGVG", "", "# NORMAL ENTRY:  CONTROL COMES HERE FROM SERVOUT", "", "LUNLAND         TC      PHASCHNG", "                OCT     00035           # GROUP 5:  RETAIN ONLY PIPA TASK", "                TC      PHASCHNG", "                OCT     05023           # GROUP 3:  PROTECT GUIDANCE WITH PRIO 21", "                OCT     21000           #       JUST HIGHER THAN SERVICER'S PRIORITY", "", "#*******************************************************************", "# GUILDENSTERN:  AUTO-MODES MONITOR (R13)", "#*******************************************************************", "", "                COUNT*  $$/R13", "", "# HERE IS THE PHILOSOPHY OF GUILDENSTERN:       ON EVERY APPEARANCE OR DISAPPEARANCE OF THE MANUAL THROTTLE", "# DISCRETE TO SELECT P67 OR P66 RESPECTIVELY:   ON EVERY APPEARANCE OF THE ATTITUDE-HOLD DISCRETE TO SELECT P66", "# UNLESS THE CURRENT PROGRAM IS P67 IN WHICH CASE THERE IS NO CHANGE", "", "GUILDEN         EXTEND                  # IS UN-AUTO-THROTTLE DISCRETE PRESENT?", "# STERN                                 # RSB 2009: Not originally a comment.", "                READ CHAN30", "                MASK    BIT5", "                CCS     A", "                TCF     STARTP67        # YES", "P67NOW?         TC      CHECKMM         # NO:  ARE WE IN P67 NOW?", "                DEC     67", "                TCF     STABL?          # NO", "STARTP66        TC      FASTCHNG        # YES", "                TC      NEWMODEX", "DEC66           DEC     66", "                EXTEND", "                DCA     HDOTDISP        # SET DESIRED ALTITUDE RATE = CURRENT", "                DXCH    VDGVERT         #       ALTITUDE RATE.", "STRTP66A        TC      INTPRET", "                SLOAD   PUSH", "                        PBIASZ", "                SLOAD   PUSH", "                        PBIASY", "                SLOAD   VDEF", "                        PBIASX", "                VXSC    SET", "                        BIASFACT", "                        RODFLAG", "                STOVL   VBIAS", "                        TEMX", "                VCOMP", "                STOVL   OLDPIPAX", "                        ZEROVECS", "                STODL   DELVROD", "                        RODSCALE", "                STODL   RODSCAL1", "                        PIPTIME", "                STORE   LASTTPIP", "                EXIT", "                CAF     ZERO", "                TS      FCOLD", "                TS      FWEIGHT", "                TS      FWEIGHT +1", "VRTSTART        TS      WCHVERT", "                CAF     TWO             # WCHPHASE = 2 ---> VERTICAL: P65,P66,P67", "                TS      WCHPHOLD", "                TS      WCHPHASE", "                TC      BANKCALL        # TEMPORARY, I HOPE HOPE HOPE", "                CADR    STOPRATE        # TEMPORARY, I HOPE HOPE HOPE", "                TC      DOWNFLAG        # PERMIT X-AXIS OVERRIDE", "                ADRES   XOVINFLG", "                TC      DOWNFLAG", "                ADRES   REDFLAG", "                TCF     VERTGUID", "", "STARTP67        TC      NEWMODEX        # NO HARM IN \"STARTING\" P67 OVER AND OVER", "                DEC     67              # SO NO NEED FOR A FASTCHNG AND NO NEED", "                CAF     ZERO            # TO SEE IF ALREADY IN P67.", "                TS      RODCOUNT", "                CAF     TEN", "                TCF     VRTSTART", "", "STABL?          CAF     BIT13           # IS UN-ATTITUDE-HOLD DISCRETE PRESENT?", "                EXTEND", "                RAND    CHAN31", "                CCS     A", "                TCF     GUILDRET        # YES ALL'S WELL", "", "P66NOW?         CS      MODREG", "                AD      DEC66", "                EXTEND", "                BZF     RESTART?", "", "                CA      RODCOUNT        # NO. HAS THE ROD SWITCH BEEN \"CLICKED\"?", "                EXTEND", "                BZF     GUILDRET        # NO. CONTINUE WITH AUTOMATIC LANDING", "                TCF     STARTP66        # YES. SWITCH INTO THE ROD MODE.", "", "RESTART?        CA      FLAGWRD1        # HAS THERE BEEN A RESTART?", "                MASK    RODFLBIT", "                EXTEND", "                BZF     STRTP66A        # YES.  REINITIALIZE BUT LEAVE VDGVERT AS", "                                        #       IS.", "", "                TCF     VERTGUID        # NO: CONTINUE WITH R.O.D.", "", "# *******************************************************************************", "# INITIALIZATION FOR THIS PASS", "# *******************************************************************************", "", "                COUNT*  $$/F2DPS", "", "GUILDRET        CAF     ZERO", "                TS      RODCOUNT", "", " +2             EXTEND", "                DCA     TPIP", "                DXCH    TPIPOLD", "", "                TC      FASTCHNG", "", "                EXTEND", "                DCA     PIPTIME1", "                DXCH    TPIP", "", "                EXTEND", "                DCA     TTF/8", "                DXCH    TTF/8TMP", "", "                CCS     FLPASS0", "                TCF     TTFINCR", "", "BRSPOT1         INDEX   WCHPHASE", "                TCF     NEWPHASE", "", "# ******************************************************************", "# ROUTINES TO START NEW PHASES", "# ******************************************************************", "", "P65START        TC      NEWMODEX", "                DEC     65", "                CS      TWO", "                TS      WCHVERT", "                TC      DOWNFLAG        # PERMIT X-AXIS OVERRIDE", "                ADRES   XOVINFLG", "                TCF     TTFINCR", "", "STARTP64        TC      NEWMODEX", "                DEC     64", "                CA      DELTTFAP        # AUGMENT TTF/8", "                ADS     TTF/8TMP", "                CA      BIT12           # ENABLE RUPT10", "                EXTEND", "                WOR     CHAN13", "                TC      DOWNFLAG        # INITIALIZE REDESIGNATION FLAG", "                ADRES   REDFLAG", "", "", "#               (CONTINUE TO TTFINCR)", "", "# *********************************************************************************", "# INCREMENT TTF/8, UPDATE LAND FOR LUNAR ROTATION, DO OTHER USEFUL THINGS", "# *********************************************************************************", "#", "#       TTFINCR COMPUTATIONS ARE AS FOLLOWS --", "#               TTF/8 UPDATED FOR TIME SINCE LAST PASS:", "#                       TTF/8 = TTF/8 + (TPIP - TPIPOLD)/8", "#               LANDING SITE VECTOR UPDATED FOR LUNAR ROTATION:", "#                       ____               ____   ____                   __", "#                       LAND = /LAND/ UNIT(LAND - LAND(TPIP - TPIPOLD) * WM)", "#               SLANT RANGE TO LANDING SITE, FOR DISPLAY:", "#                                        ____   _", "#                       RANGEDSP = ABVAL(LAND - R)", "", "TTFINCR         TC      INTPRET", "                DLOAD   DSU", "                        TPIP", "                        TPIPOLD", "                SLR     PUSH            # SHIFT SCALES DELTA TIME TO 2(17) CSECS", "                        11D", "                VXSC    VXV", "                        LAND", "                        WM", "                BVSU    RTB", "                        LAND", "                        NORMUNIT", "                VXSC    VSL1", "                        /LAND/", "                STODL   LANDTEMP", "                EXIT", "", "                DXCH    MPAC", "                DAS     TTF/8TMP        # NOW HAVE INCREMENTED TTF/8 IN TTF/8TMP", "", "                TC      FASTCHNG", "", "                EXTEND", "                DCA     TTF/8TMP", "                DXCH    TTF/8", "", "                EXTEND", "                DCA     LANDTEMP", "                DXCH    LAND", "                EXTEND", "                DCA     LANDTEMP +2", "                DXCH    LAND     +2", "                EXTEND", "                DCA     LANDTEMP +4", "                DXCH    LAND     +4", "", "                TC      TDISPSET", "                TC      FASTCHNG        # SINCE REDESIG MAY CHANGE LANDTEMP", "", "BRSPOT2         INDEX   WCHPHASE", "                TCF     PREGUIDE", ""], "alarm": ["", "                BANK    01", "                COUNT*  $$/EXEC", "FINDVAC2        TS      EXECTEM1        # (SAVE CALLER'S BANK FIRST.)", "                CCS     VAC1USE", "                TCF     VACFOUND", "                CCS     VAC2USE", "                TCF     VACFOUND", "                CCS     VAC3USE", "                TCF     VACFOUND", "                CCS     VAC4USE", "                TCF     VACFOUND", "                CCS     VAC5USE", "                TCF     VACFOUND", "                LXCH    EXECTEM1", "                CA      Q", "                TC      BAILOUT1", "                OCT     1201            # NO VAC AREAS.", "", "VACFOUND        AD      TWO             # RESERVE THIS VAC AREA BY STORING A ZERO", "                ZL                      # IN ITS VAC USE REGISTER AND STORE THE", "                INDEX   A               # ADDRESS OF THE FIRST WORD OF IT IN THE", "                LXCH    0       -1      # LOW NINE BITS OF THE PRIORITY WORD.", "                ADS     NEWPRIO", "", "NOVAC2          CAF     ZERO            # NOVAC ENTERS HERE.  FIND A CORE SET.", "                TS      LOCCTR", "                CAF     NO.CORES        # SEVEN SETS OF ELEVEN REGISTERS EACH.", "NOVAC3          TS      EXECTEM2", "                INDEX   LOCCTR", "                CCS     PRIORITY        # EACH PRIORITY REGISTER CONTAINS -0 IF", "                TCF     NEXTCORE        # THE CORESPONDING CORE SET IS AVAILABLE.", "NO.CORES        DEC     7", "                TCF     NEXTCORE        # AN ACTIVE JOB HAS A POSITIVE PRIORITY", "                                        # BUT A DORMANT JOB'S PRIORITY IS NEGATIVE", "", "CORFOUND        CA      NEWPRIO         # SET THE PRIORITY OF THIS JOB IN THE CORE", "                INDEX   LOCCTR          # SET'S PRIORITY REGISTER AND SET THE", "                TS      PRIORITY        # JOB'S PUSH-DOWN POINTER AT THE BEGINNING", "                MASK    LOW9            # OF THE WORK AREA AND OVERFLOW INDICATOR.", "                INDEX   LOCCTR", "                TS      PUSHLOC         # OFF TO PREPARE FOR INTERPRETIVE PROGRAMS.", "", "                CCS     LOCCTR          # IF CORE SET ZERO IS BEING LOADED, SET UP", "                TCF     SETLOC          # OVFIND AND FIXLOC IMMEDIATELY.", "                TS      OVFIND", "                CA      PUSHLOC", "                TS      FIXLOC", "", "SPECTEST        CCS     NEWJOB          # SEE IF ANY ACTIVE JOBS WAITING (RARE).", "                TCF     SETLOC          # MUST BE AWAKENED OUT UNCHANGED JOB.", "                TC      CCSHOLE", "                TC      CCSHOLE", "                TS      NEWJOB          # +0 SHOWS ACTIVE JOB ALREADY SET.", "                DXCH    NEWLOC", "                DXCH    LOC", "                TCF     ENDFIND", "", "SETLOC          DXCH    NEWLOC          # SET UP THE LOCATION REGISTERS FOR THIS", "                INDEX   LOCCTR", "                DXCH    LOC", "                INDEX   NEWJOB          # THIS INDEX INSTRUCTION INSURES THAT THE", "                CS      PRIORITY        # HIGHEST ACTIVE PRIORITY WILL BE COMPARED", "                AD      NEWPRIO         # WITH THE NEW PRIORITY TO SEE IF NEWJOB", "                EXTEND                  # SHOULD BE SET TO SIGNAL A SWITCH.", "                BZMF    ENDFIND", "                CA      LOCCTR          # LOCCTR IS LEFT SET AT THIS CORE SET IF", "                TS      NEWJOB          # THE CALLER WANTS TO LOAD ANY MPAC", "                TCF     ENDFIND         # REGISTERS, ETC.", "", "NEXTCORE        CAF     COREINC", "                ADS     LOCCTR", "                CCS     EXECTEM2", "                TCF     NOVAC3", "                LXCH    EXECTEM1", "                CA      Q", "                TC      BAILOUT1        # NO CORE SETS AVAILABLE.", "                OCT     1202", "# THE FOLLOWING ROUTINE SWAPS CORE SET 0 WITH THAT WHOSE RELATIVE ADDRESS IS IN NEWJOB.", "", " -2             LXCH    LOC"], "p64": ["                MASK    FLUNDBIT", "                EXTEND", "                BZF     ENDLLJOB        # TO PICK UP THE TAG", "", "                INDEX   WCHPHOLD", "                TCF     WHATDISP", "", "-2              TC      PHASCHNG        # KILL GROUP 5", "                OCT     00035", "", "P63DISPS        CAF     V06N63", "DISPCOMN        TC      BANKCALL", "                CADR    REGODSPR", "", "ENDLLJOB        TCF     ENDOFJOB", "", "P64DISPS        CA      TREDES          # HAS TREDES REACHED ZERO?", "                EXTEND", "                BZF     RED-OVER        # YES: CLEAR REDESIGNATION FLAG", "", "                CS      FLAGWRD6        # NO:  IS REDFLAG SET?", "                MASK    REDFLBIT", "                EXTEND", "                BZF     REDES-OK        # YES:  DO STATIC DISPLAY", "", "                CAF     V06N64          # OTHERWISE USE FLASHING DISPLAY", "                TC      BANKCALL", "                CADR    REFLASHR", "                TCF     GOTOPOOH        # TERMINATE", "                TCF     P64CEED         # PROCEED       PERMIT REDESIGNATIONS", "                TCF     P64DISPS        # RECYCLE", "                TCF     ENDLLJOB", "", "P64CEED         CAF     ZERO", "                TS      ELINCR1", "                TS      AZINCR1", "", "                TC      UPFLAG          # ENABLE REDESIGNATION LOGIC", "                ADRES   REDFLAG", "", "                TCF     ENDOFJOB", "", "RED-OVER        TC      DOWNFLAG", "                ADRES   REDFLAG", "REDES-OK        CAF     V06N64", "                TCF     DISPCOMN", "", "", "VERTDISP        CAF     V06N60", "                TCF     DISPCOMN", "", "", "# **************************************************************************", "# GUIDANCE FOR P65", "# **************************************************************************", "", "VERTGUID        CCS     WCHVERT", "                TCF     P67VERT         # POSITIVE NON-ZERO ---> P67", "                TCF     P66VERT         # +0", "#", "#       THE P65 GUIDANCE EQUATION IS AS FOLLOWS --", "#                     ____   ___", "#                     V2FG - VGU", "#               ACG = ----------", "#                       TAUVERT", "", "P65VERT         TC      INTPRET", "                VLOAD   VSU", "                        V2FG", "                        VGU", "                V/SC    GOTO", "                        TAUVERT", "                        AFCCALC1", "# **********************************************************", "# GUIDANCE FOR P66", "# **********************************************************", "", "P66VERT         TC      POSTJUMP", "                CADR    P66VERTA", "", "P67VERT         TC      PHASCHNG        # TERMINATE GROUP 3.", "                OCT     00003", "", "                TC      INTPRET", "                VLOAD   GOTO", "                        V", "                        VHORCOMP", "", "                SETLOC  P66LOC", "                BANK", "                COUNT*  $$/F2DPS", "", "RODTASK         CAF     PRIO22", "                TC      FINDVAC", "                EBANK=  DVCNTR", "                2CADR   RODCOMP", "", "                TCF     TASKOVER", "", "P66VERTA        TC      PHASCHNG        # TERMINATE GROUP 3.", "                OCT     00003", "", "                CAF     1SEC", "                TC      TWIDDLE", "                ADRES   RODTASK", "", "RODCOMP         INHINT", "                CAF     ZERO", "                XCH     RODCOUNT", "                EXTEND", "                MP      RODSCAL1", "                DAS     VDGVERT         # UPDATE DESIRED ALTITUDE RATE.", "", "                EXTEND                  # SET OLDPIPAX,Y,Z = PIPAX,Y,Z", "                DCA     PIPAX", "                DXCH    OLDPIPAX", "                DXCH    RUPTREG1        # SET RUPTREG1,2,3 = OLDPIPAX,Y,Z", "                CA      PIPAZ", "                XCH     OLDPIPAZ"], "p66": ["                OCT     05023           # GROUP 3:  PROTECT GUIDANCE WITH PRIO 21", "                OCT     21000           #       JUST HIGHER THAN SERVICER'S PRIORITY", "", "#*******************************************************************", "# GUILDENSTERN:  AUTO-MODES MONITOR (R13)", "#*******************************************************************", "", "                COUNT*  $$/R13", "", "# HERE IS THE PHILOSOPHY OF GUILDENSTERN:       ON EVERY APPEARANCE OR DISAPPEARANCE OF THE MANUAL THROTTLE", "# DISCRETE TO SELECT P67 OR P66 RESPECTIVELY:   ON EVERY APPEARANCE OF THE ATTITUDE-HOLD DISCRETE TO SELECT P66", "# UNLESS THE CURRENT PROGRAM IS P67 IN WHICH CASE THERE IS NO CHANGE", "", "GUILDEN         EXTEND                  # IS UN-AUTO-THROTTLE DISCRETE PRESENT?", "# STERN                                 # RSB 2009: Not originally a comment.", "                READ CHAN30", "                MASK    BIT5", "                CCS     A", "                TCF     STARTP67        # YES", "P67NOW?         TC      CHECKMM         # NO:  ARE WE IN P67 NOW?", "                DEC     67", "                TCF     STABL?          # NO", "STARTP66        TC      FASTCHNG        # YES", "                TC      NEWMODEX", "DEC66           DEC     66", "                EXTEND", "                DCA     HDOTDISP        # SET DESIRED ALTITUDE RATE = CURRENT", "                DXCH    VDGVERT         #       ALTITUDE RATE.", "STRTP66A        TC      INTPRET", "                SLOAD   PUSH", "                        PBIASZ", "                SLOAD   PUSH", "                        PBIASY", "                SLOAD   VDEF", "                        PBIASX", "                VXSC    SET", "                        BIASFACT", "                        RODFLAG", "                STOVL   VBIAS", "                        TEMX", "                VCOMP", "                STOVL   OLDPIPAX", "                        ZEROVECS", "                STODL   DELVROD", "                        RODSCALE", "                STODL   RODSCAL1", "                        PIPTIME", "                STORE   LASTTPIP", "                EXIT", "                CAF     ZERO", "                TS      FCOLD", "                TS      FWEIGHT", "                TS      FWEIGHT +1", "VRTSTART        TS      WCHVERT", "                CAF     TWO             # WCHPHASE = 2 ---> VERTICAL: P65,P66,P67", "                TS      WCHPHOLD", "                TS      WCHPHASE", "                TC      BANKCALL        # TEMPORARY, I HOPE HOPE HOPE", "                CADR    STOPRATE        # TEMPORARY, I HOPE HOPE HOPE", "                TC      DOWNFLAG        # PERMIT X-AXIS OVERRIDE", "                ADRES   XOVINFLG", "                TC      DOWNFLAG", "                ADRES   REDFLAG", "                TCF     VERTGUID", "", "STARTP67        TC      NEWMODEX        # NO HARM IN \"STARTING\" P67 OVER AND OVER", "                DEC     67              # SO NO NEED FOR A FASTCHNG AND NO NEED", "                CAF     ZERO            # TO SEE IF ALREADY IN P67.", "                TS      RODCOUNT", "                CAF     TEN", "                TCF     VRTSTART", "", "STABL?          CAF     BIT13           # IS UN-ATTITUDE-HOLD DISCRETE PRESENT?", "                EXTEND", "                RAND    CHAN31", "                CCS     A", "                TCF     GUILDRET        # YES ALL'S WELL", "", "P66NOW?         CS      MODREG", "                AD      DEC66", "                EXTEND", "                BZF     RESTART?", "", "                CA      RODCOUNT        # NO. HAS THE ROD SWITCH BEEN \"CLICKED\"?", "                EXTEND", "                BZF     GUILDRET        # NO. CONTINUE WITH AUTOMATIC LANDING", "                TCF     STARTP66        # YES. SWITCH INTO THE ROD MODE.", "", "RESTART?        CA      FLAGWRD1        # HAS THERE BEEN A RESTART?", "                MASK    RODFLBIT", "                EXTEND", "                BZF     STRTP66A        # YES.  REINITIALIZE BUT LEAVE VDGVERT AS", "                                        #       IS.", "", "                TCF     VERTGUID        # NO: CONTINUE WITH R.O.D.", "", "# *******************************************************************************", "# INITIALIZATION FOR THIS PASS", "# *******************************************************************************", "", "                COUNT*  $$/F2DPS", "", "GUILDRET        CAF     ZERO", "                TS      RODCOUNT", "", " +2             EXTEND", "                DCA     TPIP", "                DXCH    TPIPOLD"]};
const hLinuxSrc = {"boot": ["|", "|       boot.s", "|", "| boot.s is loaded at 0x7c00 by the bios-startup routines, and moves itself", "| out of the way to address 0x90000, and jumps there.", "|", "| It then loads the system at 0x10000, using BIOS interrupts. Thereafter", "| it disables all interrupts, moves the system down to 0x0000, changes", "| to protected mode, and calls the start of system. System then must", "| RE-initialize the protected mode in it's own tables, and enable", "| interrupts as needed.", "|", "| NOTE! currently system is at most 8*65536 bytes long. This should be no", "| problem, even in the future. I want to keep it simple. This 512 kB", "| kernel size should be enough - in fact more would mean we'd have to move", "| not just these start-up routines, but also do something about the cache-", "| memory (block IO devices). The area left over in the lower 640 kB is meant", "| for these. No other memory is assumed to be \"physical\", ie all memory", "| over 1Mb is demand-paging. All addresses under 1Mb are guaranteed to match", "| their physical addresses.", "|", "| NOTE1 abouve is no longer valid in it's entirety. cache-memory is allocated", "| above the 1Mb mark as well as below. Otherwise it is mainly correct.", "|", "| NOTE 2! The boot disk type must be set at compile-time, by setting", "| the following equ. Having the boot-up procedure hunt for the right", "| disk type is severe brain-damage.", "| The loader has been made as simple as possible (had to, to get it", "| in 512 bytes with the code to move to protected mode), and continuos", "| read errors will result in a unbreakable loop. Reboot by hand. It", "| loads pretty fast by getting whole sectors at a time whenever possible.", "", "| 1.44Mb disks:", "sectors = 18"], "main": ["#define __LIBRARY__", "#include <unistd.h>", "#include <time.h>", "", "/*", " * we need this inline - forking from kernel space will result", " * in NO COPY ON WRITE (!!!), until an execve is executed. This", " * is no problem, but for the stack. This is handled by not letting", " * main() use the stack at all after fork(). Thus, no function", " * calls - which means inline code for fork too, as otherwise we", " * would use the stack upon exit from 'fork()'.", " *", " * Actually only pause and fork are needed inline, so that there", " * won't be any messing with the stack from main(), but we define", " * some others too.", " */", "static inline _syscall0(int,fork)", "static inline _syscall0(int,pause)", "static inline _syscall0(int,setup)", "static inline _syscall0(int,sync)", "", "#include <linux/tty.h>", "#include <linux/sched.h>", "#include <linux/head.h>", "#include <asm/system.h>", "#include <asm/io.h>", "", "#include <stddef.h>", "#include <stdarg.h>", "#include <unistd.h>", "#include <fcntl.h>", "#include <sys/types.h>", "", "#include <linux/fs.h>", "", "static char printbuf[1024];", "", "extern int vsprintf();", "extern void init(void);", "extern void hd_init(void);", "extern long kernel_mktime(struct tm * tm);", "extern long startup_time;", "", "/*", " * Yeah, yeah, it's ugly, but I cannot find how to do this correctly", " * and this seems to work. I anybody has more info on the real-time", " * clock I'd be interested. Most of this was trial and error, and some", " * bios-listing reading. Urghh.", " */", "", "#define CMOS_READ(addr) ({ \\", "outb_p(0x80|addr,0x70); \\", "inb_p(0x71); \\", "})", "", "#define BCD_TO_BIN(val) ((val)=((val)&15) + ((val)>>4)*10)", "", "static void time_init(void)", "{", "        struct tm time;", "", "        do {", "                time.tm_sec = CMOS_READ(0);", "                time.tm_min = CMOS_READ(2);", "                time.tm_hour = CMOS_READ(4);", "                time.tm_mday = CMOS_READ(7);", "                time.tm_mon = CMOS_READ(8)-1;", "                time.tm_year = CMOS_READ(9);", "        } while (time.tm_sec != CMOS_READ(0));", "        BCD_TO_BIN(time.tm_sec);", "        BCD_TO_BIN(time.tm_min);", "        BCD_TO_BIN(time.tm_hour);", "        BCD_TO_BIN(time.tm_mday);", "        BCD_TO_BIN(time.tm_mon);", "        BCD_TO_BIN(time.tm_year);", "        startup_time = kernel_mktime(&time);", "}", "", "void main(void)         /* This really IS void, no error here. */", "{                       /* The startup routine assumes (well, ...) this */", "/*", " * Interrupts are still disabled. Do necessary setups, then", " * enable them", " */", "        time_init();", "        tty_init();", "        trap_init();", "        sched_init();", "        buffer_init();", "        hd_init();", "        sti();", "        move_to_user_mode();", "        if (!fork()) {          /* we count on this going ok */", "                init();", "        }", "/*", " *   NOTE!!   For any other task 'pause()' would mean we have to get a", " * signal to awaken, but task0 is the sole exception (see 'schedule()')", " * as task 0 gets activated at every idle moment (when no other tasks", " * can run). For task0 'pause()' just means we go check if some other", " * task can run, and if not we return here.", " */", "        for(;;) pause();", "}", "", "static int printf(const char *fmt, ...)", "{", "        va_list args;", "        int i;", "", "        va_start(args, fmt);", "        write(1,printbuf,i=vsprintf(printbuf, fmt, args));", "        va_end(args);", "        return i;", "}", "", "static char * argv[] = { \"-\",NULL };", "static char * envp[] = { \"HOME=/usr/root\", NULL };", "", "void init(void)", "{", "        int i,j;", "", "        setup();", "        if (!fork())", "                _exit(execve(\"/bin/update\",NULL,NULL));", "        (void) open(\"/dev/tty0\",O_RDWR,0);", "        (void) dup(0);", "        (void) dup(0);", "        printf(\"%d buffers = %d bytes buffer space\\n\\r\",NR_BUFFERS,", "                NR_BUFFERS*BLOCK_SIZE);", "        printf(\" Ok.\\n\\r\");", "        if ((i=fork())<0)", "                printf(\"Fork failed in init\\r\\n\");", "        else if (!i) {", "                close(0);close(1);close(2);", "                setsid();", "                (void) open(\"/dev/tty0\",O_RDWR,0);", "                (void) dup(0);", "                (void) dup(0);", "                _exit(execve(\"/bin/sh\",argv,envp));", "        }", "        j=wait(&i);", "        printf(\"child %d died with code %04x\\n\",j,i);", "        sync();", "        _exit(0);       /* NOTE! _exit, not exit() */", "}"], "sched": ["/*", " * 'sched.c' is the main kernel file. It contains scheduling primitives", " * (sleep_on, wakeup, schedule etc) as well as a number of simple system", " * call functions (type getpid(), which just extracts a field from", " * current-task", " */", "#include <linux/sched.h>", "#include <linux/kernel.h>", "#include <signal.h>", "#include <linux/sys.h>", "#include <asm/system.h>", "#include <asm/io.h>", "#include <asm/segment.h>", "", "#define LATCH (1193180/HZ)", "", "extern void mem_use(void);", "", "extern int timer_interrupt(void);", "extern int system_call(void);", "", "union task_union {", "        struct task_struct task;", "        char stack[PAGE_SIZE];", "};", "", "static union task_union init_task = {INIT_TASK,};", "", "long volatile jiffies=0;", "long startup_time=0;", "struct task_struct *current = &(init_task.task), *last_task_used_math = NULL;", "", "struct task_struct * task[NR_TASKS] = {&(init_task.task), };", "", "long user_stack [ PAGE_SIZE>>2 ] ;", "", "struct {", "        long * a;", "        short b;", "        } stack_start = { & user_stack [PAGE_SIZE>>2] , 0x10 };", "/*", " *  'math_state_restore()' saves the current math information in the", " * old math state array, and gets the new ones from the current task", " */", "void math_state_restore()", "{", "        if (last_task_used_math)", "                __asm__(\"fnsave %0\"::\"m\" (last_task_used_math->tss.i387));", "        if (current->used_math)", "                __asm__(\"frstor %0\"::\"m\" (current->tss.i387));", "        else {", "                __asm__(\"fninit\"::);", "                current->used_math=1;", "        }", "        last_task_used_math=current;", "}", "", "/*", " *  'schedule()' is the scheduler function. This is GOOD CODE! There", " * probably won't be any reason to change this, as it should work well", " * in all circumstances (ie gives IO-bound processes good response etc).", " * The one thing you might take a look at is the signal-handler code here.", " *", " *   NOTE!!  Task 0 is the 'idle' task, which gets called when no other", " * tasks can run. It can not be killed, and it cannot sleep. The 'state'", " * information in task[0] is never used.", " */", "void schedule(void)", "{", "        int i,next,c;", "        struct task_struct ** p;", "", "/* check alarm, wake up any interruptible tasks that have got a signal */", "", "        for(p = &LAST_TASK ; p > &FIRST_TASK ; --p)", "                if (*p) {", "                        if ((*p)->alarm && (*p)->alarm < jiffies) {", "                                        (*p)->signal |= (1<<(SIGALRM-1));", "                                        (*p)->alarm = 0;", "                                }", "                        if ((*p)->signal && (*p)->state==TASK_INTERRUPTIBLE)", "                                (*p)->state=TASK_RUNNING;", "                }", "", "/* this is the scheduler proper: */", "", "        while (1) {", "                c = -1;", "                next = 0;", "                i = NR_TASKS;", "                p = &task[NR_TASKS];", "                while (--i) {", "                        if (!*--p)", "                                continue;", "                        if ((*p)->state == TASK_RUNNING && (*p)->counter > c)", "                                c = (*p)->counter, next = i;", "                }", "                if (c) break;", "                for(p = &LAST_TASK ; p > &FIRST_TASK ; --p)", "                        if (*p)", "                                (*p)->counter = ((*p)->counter >> 1) +", "                                                (*p)->priority;", "        }", "        switch_to(next);", "}", "", "int sys_pause(void)", "{", "        current->state = TASK_INTERRUPTIBLE;", "        schedule();", "        return 0;", "}", "", "void sleep_on(struct task_struct **p)", "{", "        struct task_struct *tmp;", "", "        if (!p)", "                return;", "        if (current == &(init_task.task))", "                panic(\"task[0] trying to sleep\");", "        tmp = *p;", "        *p = current;", "        current->state = TASK_UNINTERRUPTIBLE;", "        schedule();", "        if (tmp)", "                tmp->state=0;", "}", "", "void interruptible_sleep_on(struct task_struct **p)"], "memory": ["#include <signal.h>", "", "#include <linux/config.h>", "#include <linux/head.h>", "#include <linux/kernel.h>", "#include <asm/system.h>", "", "int do_exit(long code);", "", "#define invalidate() \\", "__asm__(\"movl %%eax,%%cr3\"::\"a\" (0))", "", "#if (BUFFER_END < 0x100000)", "#define LOW_MEM 0x100000", "#else", "#define LOW_MEM BUFFER_END", "#endif", "", "/* these are not to be changed - thay are calculated from the above */", "#define PAGING_MEMORY (HIGH_MEMORY - LOW_MEM)", "#define PAGING_PAGES (PAGING_MEMORY/4096)", "#define MAP_NR(addr) (((addr)-LOW_MEM)>>12)", "", "#if (PAGING_PAGES < 10)", "#error \"Won't work\"", "#endif", "", "#define copy_page(from,to) \\", "__asm__(\"cld ; rep ; movsl\"::\"S\" (from),\"D\" (to),\"c\" (1024):\"cx\",\"di\",\"si\")", "", "static unsigned short mem_map [ PAGING_PAGES ] = {0,};", "", "/*", " * Get physical address of first (actually last :-) free page, and mark it", " * used. If no free pages left, return 0.", " */", "unsigned long get_free_page(void)", "{", "register unsigned long __res asm(\"ax\");", "", "__asm__(\"std ; repne ; scasw\\n\\t\"", "        \"jne 1f\\n\\t\"", "        \"movw $1,2(%%edi)\\n\\t\"", "        \"sall $12,%%ecx\\n\\t\"", "        \"movl %%ecx,%%edx\\n\\t\"", "        \"addl %2,%%edx\\n\\t\"", "        \"movl $1024,%%ecx\\n\\t\"", "        \"leal 4092(%%edx),%%edi\\n\\t\"", "        \"rep ; stosl\\n\\t\"", "        \"movl %%edx,%%eax\\n\"", "        \"1:\"", "        :\"=a\" (__res)", "        :\"0\" (0),\"i\" (LOW_MEM),\"c\" (PAGING_PAGES),", "        \"D\" (mem_map+PAGING_PAGES-1)", "        :\"di\",\"cx\",\"dx\");", "return __res;", "}", "", "/*", " * Free a page of memory at physical address 'addr'. Used by", " * 'free_page_tables()'", " */", "void free_page(unsigned long addr)", "{", "        if (addr<LOW_MEM) return;", "        if (addr>HIGH_MEMORY)", "                panic(\"trying to free nonexistent page\");", "        addr -= LOW_MEM;", "        addr >>= 12;", "        if (mem_map[addr]--) return;"], "make": ["gas -c -o boot/head.o boot/head.s", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -nostdinc -Iinclude -c -o init/main.o init/main.c", "(cd kernel; make)", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o sched.o sched.c", "gas -c -o system_call.o system_call.s", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o traps.o traps.c", "gas -c -o asm.o asm.s", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o fork.o fork.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o panic.o panic.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o printk.o printk.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o vsprintf.o vsprintf.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o tty_io.o tty_io.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o console.o console.c", "gas -c -o keyboard.o keyboard.s", "gas -c -o rs_io.o rs_io.s", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o hd.o hd.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o sys.o sys.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o exit.o exit.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o serial.o serial.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o mktime.o mktime.c", "gld -r -o kernel.o sched.o system_call.o traps.o asm.o fork.o panic.o printk.o vsprintf.o tty_io.o console.o keyboard.o rs_io.o hd.o sys.o exit.o serial.o mktime.o", "(cd mm; make)", "gcc -O -Wall -fstrength-reduce -fcombine-regs -fomit-frame-pointer -finline-functions -nostdinc -I../include -c -o memory.o memory.c", "gas -c -o page.o page.s", "gld -r -o mm.o memory.o page.o", "(cd fs; make)", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o open.o open.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o read_write.o read_write.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o inode.o inode.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o file_table.o file_table.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o buffer.o buffer.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o super.o super.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o block_dev.o block_dev.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o char_dev.o char_dev.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o file_dev.o file_dev.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o stat.o stat.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o exec.o exec.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o pipe.o pipe.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o namei.o namei.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o bitmap.o bitmap.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o fcntl.o fcntl.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o ioctl.o ioctl.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o tty_ioctl.o tty_ioctl.c", "gcc -Wall -O -fstrength-reduce -fcombine-regs -fomit-frame-pointer -mstring-insns -nostdinc -I../include -c -o truncate.o truncate.c", "gld -r -o fs.o open.o read_write.o inode.o file_table.o buffer.o super.o block_dev.o char_dev.o file_dev.o stat.o exec.o pipe.o namei.o bitmap.o fcntl.o ioctl.o tty_ioctl.o truncate.o", "(cd lib; make)", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o ctype.o ctype.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o _exit.o _exit.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o open.o open.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o close.o close.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o errno.o errno.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o write.o write.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o dup.o dup.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o setsid.o setsid.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o execve.o execve.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o wait.o wait.c", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -finline-functions -mstring-insns -nostdinc -I../include -c -o string.o string.c", "gar rcs lib.a ctype.o _exit.o open.o close.o errno.o write.o dup.o setsid.o execve.o wait.o string.o", "gld -s -x -M boot/head.o init/main.o kernel/kernel.o mm/mm.o fs/fs.o lib/lib.a -o tools/system > System.map", "gcc -Wall -O -fstrength-reduce -fomit-frame-pointer -fcombine-regs -o tools/build tools/build.c", "chmem +65000 tools/build", "as -0 -a -o boot/boot.o tmp.s", "ld -0 -s -o boot/boot boot/boot.o", "tools/build boot/boot tools/system > Image", "sync"]};


const hFont = (W, H, k) => Math.max(11 * k, Math.min(W / 75, H / 40));
function hWrap(text, width) {
  const out = []; let line = '';
  for (const word of text.split(' ')) {
    const t = line ? line + ' ' + word : word;
    if (line && g.measureText(t).width > width) { out.push(line); line = word; } else line = t;
  }
  out.push(line);
  return out;
}
function hAt(knots, t) {
  if (t < knots[0][0]) return null;
  for (let i = 1; i < knots.length; i++) if (t < knots[i][0]) {
    const [t0, v0] = knots[i - 1], [t1, v1] = knots[i];
    return v0 + (v1 - v0) * (t - t0) / (t1 - t0);
  }
  return knots[knots.length - 1][1];
}
function hBox(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }

// --- Apollo 11: Eagle's powered descent, 102:32:22 to 102:46:23 ground elapsed time (14 minutes).
const hT = s => { const [a, b] = s.split(':'); return (a - 32) * 60 + (b - 22); }; // '41:51' means 102:41:51
const hGet = t => { const s = Math.floor(t) + 22, m = 32 + Math.floor(s / 60); return '102:' + String(m).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const hAlt = [['41:51', 5000], ['42:13', 3000], ['42:24', 2000], ['42:37', 1000], ['43:01', 750], ['43:07', 700], ['43:11', 600], ['43:16', 540], ['43:26', 400], ['43:33', 350], ['43:35', 330], ['43:46', 300], ['43:52', 270], ['44:07', 250], ['44:16', 220], ['44:24', 200], ['44:31', 160], ['44:40', 120], ['44:45', 100], ['44:54', 75], ['45:08', 60], ['45:17', 40], ['45:21', 30], ['45:25', 20], ['45:40', 0]].map(([a, b]) => [hT(a), b]);
const hRate = [['41:51', -100], ['42:13', -70], ['42:24', -50], ['42:37', -30], ['43:01', -23], ['43:07', -21], ['43:11', -19], ['43:16', -15], ['43:26', -9], ['43:33', -4], ['43:35', -3.5], ['43:46', -3.5], ['43:52', -1.5], ['44:07', -2.5], ['44:16', -3.5], ['44:24', -4.5], ['44:26', -5.5], ['44:31', -6.5], ['44:33', -5.5], ['44:45', -3.5], ['44:54', -0.5], ['45:08', -2.5], ['45:21', -2.5], ['45:25', -0.5], ['45:40', 0]].map(([a, b]) => [hT(a), b]);
const hFwd = [['43:26', 58], ['43:46', 47], ['44:07', 19], ['44:16', 13], ['44:23', 11], ['44:33', 9], ['44:45', 9], ['44:54', 6], ['45:08', 2], ['45:25', 4], ['45:40', 0]].map(([a, b]) => [hT(a), b]);
const hLpd = [['42:37', 47], ['43:01', 35], ['43:07', 33], ['43:16', 30]].map(([a, b]) => [hT(a), b]);
const hAlarms = [['38:26', '38:53', '1202'], ['39:14', '39:20', '1202'], ['42:19', '42:31', '1201'], ['42:41', '42:46', '1202']].map(([a, b, c]) => [hT(a), hT(b), c]);
const hPhases = [['BRAKING', 'P63', 0], ['APPROACH', 'P64', hT('41:35')], ['LANDING', 'P66', hT('43:22')], ['TOUCHDOWN', 'P68', hT('45:47')]];
const hFiles = { ign: 'BURN_BABY_BURN--MASTER_IGNITION_ROUTINE.agc', p63: 'LUNAR_LANDING_GUIDANCE_EQUATIONS.agc', alarm: 'EXECUTIVE.agc', p64: 'LUNAR_LANDING_GUIDANCE_EQUATIONS.agc', p66: 'LUNAR_LANDING_GUIDANCE_EQUATIONS.agc' };
const hWho = { ARMSTRONG: ['ARMSTRONG', '#f4f1ea'], ALDRIN: ['ALDRIN', '#9fd0ff'], DUKE: ['CAPCOM DUKE', '#ffc46b'], COLLINS: ['COLLINS', '#a8e6a0'] };
const hSpan = 841;

function apolloState(t) {
  const alarm = hAlarms.find(([a, b]) => t >= a && t < b);
  const ph = hPhases.filter(p => t >= p[2]).pop() || hPhases[0];
  const s = { prog: ph[1].slice(1), verb: '16', noun: '68', r: [null, null, null], alarm: !!alarm, alt: t >= 41 && t < 349 || t >= hT('44:13') && t < hT('45:40'), vel: t >= hT('44:13') && t < hT('45:40'), phase: ph };
  const reg = (v, scale = 1) => v === null ? null : Math.round(v * scale);
  if (alarm) Object.assign(s, { verb: '05', noun: '09', r: ['0' + alarm[2], null, null] });
  else if (t >= hT('38:11') && t < hT('38:26')) Object.assign(s, { noun: '63', r: [-2900, null, null] });
  else if (t >= hT('45:47')) Object.assign(s, { verb: '', noun: '', r: [null, null, null] });
  else if (t >= hT('43:22')) Object.assign(s, { verb: '06', noun: '60', r: [reg(hAt(hFwd, t), 10), reg(hAt(hRate, t), 10), reg(hAt(hAlt, t))] });
  else if (t >= hT('41:35')) Object.assign(s, { verb: '06', noun: '64', r: [reg(hAt(hLpd, t)), reg(hAt(hRate, t), 10), reg(hAt(hAlt, t))] });
  return s;
}
function apolloCode(t) {
  const alarm = hAlarms.find(([a, b]) => t >= a && t < b);
  if (alarm) return ['alarm', hApolloCode.alarm.findIndex(l => new RegExp('OCT\\s+' + alarm[2]).test(l))];
  const span = [['ign', 0, 49], ['p63', 49, hT('41:35')], ['p64', hT('41:35'), hT('43:22')], ['p66', hT('43:22'), hT('45:47')]];
  const [key, a, b] = span.find(s => t < s[2]) || span[span.length - 1];
  return [key, Math.floor(Math.min(1, (t - a) / (b - a)) * (hApolloCode[key].length - 1))];
}
function apolloDraw(w, dt, f, W, H, k) {
  const t = progress(f, hSpan) * hSpan, fs = hFont(W, H, k), m = fs * 2.2, wide = W > H * 1.15;
  if (!st) st = { acty: 0 };
  if (hit) st.acty = 1;
  st.acty = Math.max(0, st.acty - dt * 6);
  g.fillStyle = '#05070a'; g.fillRect(0, 0, W, H);
  g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  // Header: mission line and the ground elapsed time.
  g.fillStyle = '#7d8794'; g.font = sans(fs * 0.85, 600);
  g.fillText('APOLLO 11  ·  EAGLE  ·  POWERED DESCENT  ·  20 JULY 1969', m, m + fs * 0.4);
  g.fillStyle = '#e9edf2'; g.font = mono(fs * 2.4);
  g.fillText('GET ' + hGet(t), m, m + fs * 3.2);
  const landed = t >= hT('45:58');
  g.fillStyle = landed ? '#ffc46b' : '#7d8794'; g.font = sans(fs * 0.85, 600);
  g.fillText(landed ? 'TRANQUILITY BASE' : 'GROUND ELAPSED TIME', m, m + fs * 4.6);
  // Phase strip.
  const s = apolloState(t), px = wide ? W * 0.5 : m, pw = wide ? W * 0.5 - m - fs * 4.5 : W - 2 * m - fs * 4.5, py = wide ? m + fs * 0.2 : m + fs * 6;
  hPhases.forEach((p, i) => {
    const x = px + pw * i / 4, on = p === s.phase;
    g.fillStyle = on ? '#e9edf2' : t >= p[2] ? '#5b6573' : '#2c333c';
    g.fillRect(x, py, pw / 4 - fs * 0.4, fs * 0.25);
    g.font = sans(fs * 0.8, on ? 700 : 500);
    g.fillText(p[1] + ' ' + p[0], x, py + fs * 1.4, pw / 4 - fs * 0.6);
  });
  // DSKY.
  const dW = wide ? Math.min(W * 0.36, H * 0.5) : Math.min(W - 2 * m, H * 0.38), dH = dW * 0.62;
  const dx = wide ? W - m - dW : (W - dW) / 2, dy = wide ? m + fs * 3.2 : py + fs * 2.6;
  apolloDsky(s, t, dx, dy, dW, dH, k);
  // Transcript: newest at the bottom, older lines fading upward.
  const tx = m, tw = wide ? W * 0.56 - m : W - 2 * m, top = wide ? m + fs * 6.5 : dy + dH + fs * 1.5, bottom = H - m * 1.4;
  const lines = hApolloTalk.filter(l => l[0] <= t);
  let y = bottom;
  const lh = fs * 1.42;
  g.font = sans(fs, 400);
  for (let i = lines.length - 1; i >= 0 && y > top; i--) {
    const [lt, who, onboard, text] = lines[i];
    const age = lines.length - 1 - i, typed = i === lines.length - 1 ? Math.floor((t - lt) * 28 + 2) : 1e9;
    g.font = sans(fs * (onboard ? 0.95 : 1), 400);
    const rows = hWrap(text.slice(0, typed), tw - fs * 9);
    y -= rows.length * lh + fs * 0.5;
    if (y < top) break;
    const a = Math.max(0.12, 1 - age * 0.11);
    g.globalAlpha = a;
    g.fillStyle = '#5b6573'; g.font = mono(fs * 0.78); g.fillText(hGet(lt), tx, y + fs * 0.95);
    const [name, col] = hWho[who];
    g.fillStyle = col; g.font = sans(fs * 0.72, 700); g.fillText(name + (onboard ? ' · ONBOARD' : ''), tx + fs * 5.2, y + fs * 0.95);
    g.fillStyle = onboard ? '#aab3bf' : '#e9edf2'; g.font = (onboard ? 'italic ' : '') + sans(fs * (onboard ? 0.95 : 1), 400);
    rows.forEach((r, j) => g.fillText(r, tx + fs * 5.2, y + fs * 2.2 + j * lh));
    y -= fs * 1.2;
  }
  g.globalAlpha = 1;
  // Flight code, scrolling with the phase; the alarm routine shows while an alarm is up.
  if (wide) {
    const [key, at] = apolloCode(t), code = hApolloCode[key], cy = dy + dH + fs * 2, ch = bottom - cy, n = Math.floor(ch / (fs * 1.05)) - 2;
    if (n > 4) {
      g.fillStyle = '#5b6573'; g.font = sans(fs * 0.72, 700);
      g.fillText('LUMINARY 099  ·  ' + hFiles[key], dx, cy, dW);
      g.font = mono(fs * 0.78);
      const start = Math.max(0, Math.min(code.length - n, at - (n >> 1)));
      for (let i = 0; i < n && start + i < code.length; i++) {
        const ln = start + i, ly = cy + fs * 1.6 + i * fs * 1.05;
        if (ln === at) { g.fillStyle = s.alarm ? 'rgba(255,90,70,.25)' : 'rgba(120,255,160,.12)'; g.fillRect(dx - fs * 0.3, ly - fs * 0.8, dW + fs * 0.6, fs * 1.05); }
        g.fillStyle = ln === at ? (s.alarm ? '#ffb4a8' : '#b6ffc8') : '#3f6a4e';
        g.fillText(code[ln].slice(0, Math.floor(dW / g.measureText('M').width)), dx, ly);
      }
    }
  }
  g.fillStyle = '#3c444e'; g.font = sans(fs * 0.68, 500);
  g.fillText('Transcript: Apollo Lunar Surface Journal (NASA). Display values from the crew’s callouts.', m, H - m * 0.55);
}
function apolloDsky(s, t, x, y, w, h, k) {
  g.fillStyle = '#2a2d31'; hBox(x, y, w, h, w * 0.02); g.fill();
  const lw = w * 0.4, u = w / 40;
  // Caution lamps, left; lit ones are amber or white.
  const lamps = [['UPLINK ACTY', 0], ['TEMP', 0], ['NO ATT', 0], ['GIMBAL LOCK', 0], ['STBY', 0], ['PROG', s.alarm], ['KEY REL', s.alarm], ['RESTART', 0], ['OPR ERR', 0], ['TRACKER', 0], ['', 0], ['ALT', s.alt], ['', 0], ['VEL', s.vel]];
  g.font = sans(u * 0.95, 700); g.textAlign = 'center';
  lamps.forEach(([name, on], i) => {
    const lx = x + u + (i % 2) * (lw - u) / 2, ly = y + u + Math.floor(i / 2) * (h - 2 * u) / 7;
    const amber = ['TEMP', 'GIMBAL LOCK', 'PROG', 'RESTART', 'TRACKER', 'ALT', 'VEL'].includes(name);
    g.fillStyle = on ? (amber ? '#ffb347' : '#f3f3ee') : '#3a3d42';
    g.fillRect(lx, ly, (lw - u) / 2 - u * 0.4, (h - 2 * u) / 7 - u * 0.4);
    g.fillStyle = on ? '#1b1b1b' : '#55595f';
    if (name) g.fillText(name, lx + ((lw - u) / 2 - u * 0.4) / 2, ly + (h - 2 * u) / 14 + u * 0.35);
  });
  // Electroluminescent display, right.
  const ex = x + lw + u, ew = w - lw - 2 * u;
  g.fillStyle = '#0c0f0c'; g.fillRect(ex, y + u, ew, h - 2 * u);
  const on = '#7dff9b', ghost = 'rgba(125,255,155,.07)';
  const seg = (txt, cx, cy, size, ghostTxt) => {
    g.font = mono(size); g.textAlign = 'right';
    g.fillStyle = ghost; g.fillText(ghostTxt, cx, cy);
    if (txt) { g.fillStyle = on; g.fillText(txt, cx, cy); }
  };
  const acty = (Math.sin(t * 31) + Math.sin(t * 17.3) > 1.1) || st.acty > 0.3 || s.alarm && Math.sin(t * 9) > 0;
  g.fillStyle = acty ? on : '#1b241d'; g.fillRect(ex + u * 0.6, y + u * 1.6, ew * 0.3, h * 0.2);
  g.fillStyle = acty ? '#0c0f0c' : '#33463a'; g.font = sans(u * 0.85, 700); g.textAlign = 'center';
  g.fillText('COMP', ex + u * 0.6 + ew * 0.15, y + u * 1.6 + h * 0.09); g.fillText('ACTY', ex + u * 0.6 + ew * 0.15, y + u * 1.6 + h * 0.15);
  const big = h * 0.13, right = ex + ew - u * 0.8;
  g.fillStyle = on; g.font = sans(u * 0.8, 700); g.textAlign = 'center';
  g.fillText('PROG', right - big * 0.6, y + u * 2.3);
  g.fillText('VERB', ex + u * 0.6 + ew * 0.15, y + h * 0.33); g.fillText('NOUN', right - big * 0.6, y + h * 0.33);
  seg(s.prog, right, y + u * 2.3 + big, big, '88');
  seg(s.verb, ex + u * 0.6 + ew * 0.15 + big * 0.6, y + h * 0.33 + big, big, '88');
  seg(s.noun, right, y + h * 0.33 + big, big, '88');
  s.r.forEach((v, i) => {
    const ry = y + h * (0.6 + i * 0.13);
    g.fillStyle = 'rgba(125,255,155,.35)'; g.fillRect(ex + u, ry - big * 0.95, ew - 2 * u, Math.max(1, u * 0.12));
    seg(v === null ? '' : typeof v === 'string' ? v : (v < 0 ? '−' : '+') + String(Math.abs(v)).padStart(5, '0'), right, ry + big * 0.15, big, '+88888');
  });
  g.textAlign = 'left';
}

// --- Bitcoin: mining block 0. The nonce climbs towards the one that worked, 2,083,236,893, and every hash shown is the
// real double SHA-256 of the genesis header with that nonce.
const hPrimes = n => { const p = []; for (let i = 2; p.length < n; i++) if (p.every(q => i % q)) p.push(i); return p; };
const hK = hPrimes(64).map(p => Math.floor((Math.cbrt(p) % 1) * 2 ** 32) >>> 0);
const hH0 = hPrimes(8).map(p => Math.floor((Math.sqrt(p) % 1) * 2 ** 32) >>> 0);
function hSha(msg) {
  const l = msg.length, n = ((l + 9 + 63) >> 6) << 6, b = new Uint8Array(n);
  b.set(msg); b[l] = 0x80;
  new DataView(b.buffer).setUint32(n - 4, l * 8);
  const h = hH0.slice(), wv = new Uint32Array(64), dv = new DataView(b.buffer);
  const r = (x, s) => (x >>> s) | (x << (32 - s));
  for (let o = 0; o < n; o += 64) {
    for (let i = 0; i < 16; i++) wv[i] = dv.getUint32(o + i * 4);
    for (let i = 16; i < 64; i++) {
      const a = wv[i - 15], c = wv[i - 2];
      wv[i] = (wv[i - 16] + (r(a, 7) ^ r(a, 18) ^ (a >>> 3)) + wv[i - 7] + (r(c, 17) ^ r(c, 19) ^ (c >>> 10))) | 0;
    }
    let [A, B, C, D, E, F, G, Hh] = h;
    for (let i = 0; i < 64; i++) {
      const t1 = (Hh + (r(E, 6) ^ r(E, 11) ^ r(E, 25)) + ((E & F) ^ (~E & G)) + hK[i] + wv[i]) | 0;
      const t2 = ((r(A, 2) ^ r(A, 13) ^ r(A, 22)) + ((A & B) ^ (A & C) ^ (B & C))) | 0;
      Hh = G; G = F; F = E; E = (D + t1) | 0; D = C; C = B; B = A; A = (t1 + t2) | 0;
    }
    [A, B, C, D, E, F, G, Hh].forEach((v, i) => { h[i] = (h[i] + v) | 0; });
  }
  const out = new Uint8Array(32), ov = new DataView(out.buffer);
  h.forEach((v, i) => ov.setUint32(i * 4, v));
  return out;
}
const hHex = b => Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
const hFromHex = s => new Uint8Array(s.match(/../g).map(x => parseInt(x, 16)));
const hMerkle = '4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b';
const hNonce = 2083236893;
const hHeader = (() => {
  const b = new Uint8Array(80), dv = new DataView(b.buffer);
  dv.setUint32(0, 1, true);
  b.set(hFromHex(hMerkle).reverse(), 36);
  dv.setUint32(68, 1231006505, true); dv.setUint32(72, 0x1d00ffff, true);
  return b;
})();
function hBlockHash(nonce) {
  new DataView(hHeader.buffer).setUint32(76, nonce >>> 0, true);
  return hHex(hSha(hSha(hHeader)).reverse());
}
const hCoinbase = '04ffff001d0104455468652054696d65732030332f4a616e2f32303039204368616e63656c6c6f72206f6e206272696e6b206f66207365636f6e64206261696c6f757420666f722062616e6b73';
const hZeros = h => h.match(/^0*/)[0].length;
function genesisDraw(w, dt, f, W, H, k) {
  const p = progress(f, 600), fs = hFont(W, H, k), m = fs * 2.2, wide = W > H * 1.15, orange = '#f7931a';
  const found = p >= 0.94, nonce = found ? hNonce : Math.floor(hNonce * p / 0.94);
  if (!st || (!found && st.found)) st = { rows: [], wait: 0, best: null, found: false, last: -1 };
  // New attempts scroll in, a little faster with the music; a beat lights the newest one.
  st.wait -= dt * (0.6 + 1.2 * slow);
  if (!found && st.wait <= 0) {
    st.wait = 0.16;
    const n = Math.min(hNonce - 1, nonce + (Math.random() * 400 | 0)), h = hBlockHash(n);
    st.rows.push({ n, h, glow: hit ? 1 : 0.35 });
    if (st.rows.length > 60) st.rows.shift();
    if (!st.best || hZeros(h) > hZeros(st.best.h)) st.best = { n, h };
  }
  if (found && !st.found) { st.found = true; st.rows.push({ n: hNonce, h: hBlockHash(hNonce), glow: 1, win: true }); }
  if (hit && st.rows.length) st.rows[st.rows.length - 1].glow = 1;
  g.fillStyle = '#07070a'; g.fillRect(0, 0, W, H);
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.fillStyle = orange; g.font = sans(fs * 0.85, 700); g.fillText('BITCOIN  ·  BLOCK 0', m, m + fs * 0.4);
  g.fillStyle = '#ece8e1'; g.font = sans(fs * 2.2, 300); g.fillText('The genesis block', m, m + fs * 3);
  g.fillStyle = '#8a8579'; g.font = sans(fs * 0.95); g.fillText('Mined 3 January 2009, 18:15:05 UTC', m, m + fs * 4.6);
  // Header fields.
  const fx = m, fw = wide ? W * 0.38 : W - 2 * m, cw = fs * 0.62;
  let y = m + fs * 7.5;
  g.font = mono(fs * 0.9);
  const field = (name, value, col = '#cfc9bf') => {
    g.fillStyle = '#6e695f'; g.font = sans(fs * 0.72, 700); g.fillText(name.toUpperCase(), fx, y);
    g.font = mono(fs * 0.9); g.fillStyle = col;
    const per = Math.max(16, Math.floor(fw / cw / 2) * 2);
    for (let i = 0; i < value.length; i += per) { y += fs * 1.25; g.fillText(value.slice(i, i + per), fx, y); }
    y += fs * 1.6;
  };
  field('Version', '1');
  field('Previous block', '0'.repeat(64), '#6e695f');
  field('Merkle root', hMerkle);
  field('Time', '1231006505  (2009-01-03 18:15:05)');
  field('Target (bits 1d00ffff)', '00000000ffff' + '0'.repeat(52), '#6e695f');
  g.fillStyle = '#6e695f'; g.font = sans(fs * 0.72, 700); g.fillText('NONCE', fx, y);
  g.fillStyle = found ? orange : '#ece8e1'; g.font = mono(fs * 2); g.fillText(nonce.toLocaleString('en-US'), fx, y + fs * 2.3);
  // Attempts, newest at the bottom.
  const ax = wide ? W * 0.46 : m, aw = wide ? W - ax - m : W - 2 * m, top = wide ? m + fs * 7 : y + fs * 4.5;
  let bottom = H - m * 1.4;
  if (found) bottom -= fs * 9;
  if (bottom - top > fs * 3) {
    g.fillStyle = '#6e695f'; g.font = sans(fs * 0.72, 700);
    g.fillText('DOUBLE SHA-256 OF THE HEADER, BYTE-REVERSED', ax, top);
    if (st.best) { g.font = mono(fs * 0.78); g.fillText('best so far: ' + hZeros(st.best.h) + ' leading zeros at nonce ' + st.best.n.toLocaleString('en-US'), ax, top + fs * 1.5); }
    const hs = Math.min(fs * 0.85, aw / 78 / 0.6), lh = hs * 1.5, n = Math.floor((bottom - top - fs * 3) / lh), per = 64;
    st.rows.slice(-n).forEach((r, i, a) => {
      const ry = bottom - (a.length - 1 - i) * lh;
      r.glow = Math.max(r.win ? 1 : 0, r.glow - dt * 0.8);
      g.globalAlpha = r.win ? 1 : 0.35 + 0.65 * ((i + 1) / a.length) * (0.6 + 0.4 * r.glow);
      g.font = mono(hs);
      g.fillStyle = r.win ? orange : '#8a8579'; g.fillText(String(r.n).padStart(10, ' '), ax, ry);
      const z = hZeros(r.h), hx = ax + g.measureText('0').width * 12, shown = r.h.slice(0, per);
      g.fillStyle = r.win ? orange : '#f0c27a'; g.fillText(shown.slice(0, z), hx, ry);
      g.fillStyle = r.win ? '#ffe2b8' : '#cfc9bf'; g.fillText(shown.slice(z), hx + g.measureText(shown.slice(0, z)).width, ry);
    });
    g.globalAlpha = 1;
  }
  // Found: the coinbase message, then the reward.
  if (found) {
    const q = Math.min(1, (p - 0.94) / 0.04), by = H - m * 1.4 - fs * 7.2, msg = 'The Times 03/Jan/2009 Chancellor on brink of second bailout for banks';
    g.fillStyle = orange; g.font = sans(fs * 0.72, 700); g.fillText('FOUND  ·  COINBASE SCRIPT', ax, by);
    g.font = mono(fs * 0.72); g.fillStyle = '#6e695f';
    const per = Math.floor(aw / (fs * 0.72 * 0.6)), hex = hCoinbase.slice(0, Math.floor(hCoinbase.length * Math.min(1, q * 2)));
    for (let i = 0; i < 2; i++) g.fillText(hex.slice(i * per, (i + 1) * per), ax, by + fs * 1.3 + i * fs * 1.1);
    g.fillStyle = '#ece8e1'; g.font = sans(fs * 1.25, 500);
    hWrap(msg.slice(0, Math.floor(msg.length * Math.max(0, q * 2 - 1))), aw).forEach((l, i) => g.fillText(l, ax, by + fs * 4.6 + i * fs * 1.6));
    if (q >= 1) { g.fillStyle = '#8a8579'; g.font = sans(fs * 0.85); g.fillText('Reward: 50 BTC, an output that can never be spent.', ax, by + fs * 7.6); }
  }
  g.fillStyle = '#3e3b36'; g.font = sans(fs * 0.68, 500);
  g.fillText('Every hash on screen is computed live from the real header of block 0.', m, H - m * 0.55);
}

// --- Linux 0.01: the article in comp.os.minix, a look through the sources, a full make, and the first boot message.
// Laid out as an 80 by 25 text screen. Weights are seconds at the natural pace; the whole script stretches to fit.
const hLinuxScript = (() => {
  const s = [];
  const out = (lines, each = 0.25) => s.push({ lines, each });
  const cmd = text => s.push({ cmd: text });
  out(['Newsgroups: comp.os.minix', 'From: torvalds@klaava.Helsinki.FI (Linus Benedict Torvalds)', 'Subject: What would you like to see most in minix?',
    'Summary: small poll for my new operating system', 'Message-ID: <1991Aug25.205708.9541@klaava.Helsinki.FI>', 'Date: 25 Aug 91 20:57:08 GMT', '',
    '  [...] (just a hobby, won\'t be big and professional like gnu) [...]', '', ''], 0.6);
  s.push({ pause: 8 });
  cmd('cd linux'); cmd('ls');
  out(['Makefile        boot            fs              include         init', 'kernel          lib             mm              tools', '']);
  cmd('more boot/boot.s'); out(hLinuxSrc.boot, 1.8); out(['']);
  cmd('more kernel/sched.c'); out(hLinuxSrc.sched, 1.8); out(['']);
  cmd('more mm/memory.c'); out(hLinuxSrc.memory, 1.8); out(['']);
  cmd('more init/main.c'); out(hLinuxSrc.main, 1.8); out(['']);
  cmd('make'); out(hLinuxSrc.make, 1.6);
  s.push({ pause: 4 });
  s.push({ clear: true }); out(['', 'Loading system ...', '', ''], 1.5);
  s.push({ pause: 6 });
  out(['', '', 'linux-0.01: 88 files, put up for download on ftp.funet.fi, 17 September 1991.'], 0.5);
  let at = 0;
  for (const x of s) { x.at = at; at += x.cmd ? x.cmd.length * 0.09 + 0.8 : x.lines ? x.lines.length * x.each : x.pause || 0; }
  s.total = at;
  return s;
})();
function linuxDraw(w, dt, f, W, H, k) {
  const now = progress(f, 600) * hLinuxScript.total * 1.02;
  const rows = [];
  const put = text => { if (text === '') { rows.push(''); return; } for (let i = 0; i < text.length; i += 80) rows.push(text.slice(i, i + 80)); };
  let cursorRow = -1, busy = false, booted = false;
  for (const x of hLinuxScript) {
    if (x.at > now) break;
    const e = now - x.at;
    if (x.clear) { rows.length = 0; booted = true; }
    else if (x.cmd) { const line = '$ ' + x.cmd.slice(0, Math.floor(e / 0.09)); put(line); cursorRow = rows.length - 1; }
    else if (x.lines) { x.lines.slice(0, Math.floor(e / x.each) + 1).forEach(put); cursorRow = -1; busy = e < x.lines.length * x.each; }
  }
  if (now >= hLinuxScript.total) cursorRow = -1;
  if (cursorRow < 0 && !busy && !booted) { rows.push('$ '); cursorRow = rows.length - 1; }
  const vis = rows.slice(-25), cr = cursorRow - (rows.length - vis.length);
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  let fs = Math.min(W * 0.86 / 80 / 0.6, H * 0.84 / 25 / 1.25);
  g.font = mono(fs);
  const cw = g.measureText('M').width;
  if (cw * 80 > W * 0.86) { fs *= W * 0.86 / (cw * 80); g.font = mono(fs); }
  const ch = g.measureText('M').width, lh = fs * 1.25, x0 = (W - ch * 80) / 2, y0 = (H - lh * 25) / 2;
  g.textAlign = 'left'; g.textBaseline = 'top';
  vis.forEach((r, i) => {
    g.fillStyle = r.startsWith('$ ') ? '#f2f2f2' : '#b4b4b4';
    g.fillText(r, x0, y0 + i * lh);
  });
  if (cr >= 0 && cr < 25 && (performance.now() / 530 | 0) % 2) {
    g.fillStyle = '#b4b4b4'; g.fillRect(x0 + ch * vis[cr].length, y0 + cr * lh + lh * 0.78, ch, lh * 0.14);
  }
  g.textBaseline = 'alphabetic';
}

// --- Mars Pathfinder, 1997: a priority inversion on Mars, simulated. Three tasks share the information bus behind one
// lock; when the low-priority weather task holds it and a medium-priority task runs, the high-priority bus task
// misses its deadline and the watchdog resets the computer. The fix, uploaded from Earth, turns on priority inheritance.
const hTasks = [
  { name: 'bc_dist', role: 'information bus  ·  high priority', pri: 3, col: '#7cc4ff' },
  { name: 'communications', role: 'medium priority', pri: 2, col: '#c9a6ff' },
  { name: 'ASI/MET', role: 'weather data  ·  low priority', pri: 1, col: '#7be0a8' }];
function hSim(met, inherit, force) {
  return { tick: 0, met, inherit, force, jobs: [null, null, null], next: [0, 30 + Math.random() * 80 | 0, 15], holder: -1, dead: 0, hist: [], resets: 0, snap: null };
}
function hStep(s) {
  if (s.dead > 0) { s.dead--; s.hist.push({ reset: true }); s.tick++; return; }
  const T = s.tick;
  if (T >= s.next[0]) { s.jobs[0] = s.jobs[0] || { left: 3, rel: T }; s.next[0] = T + 40; }
  if (T >= s.next[1]) { s.jobs[1] = s.jobs[1] || { left: 34, rel: T }; s.next[1] = T + 90 + Math.random() * 120 | 0; }
  if (s.met && T >= s.next[2]) { s.jobs[2] = s.jobs[2] || { left: 9, rel: T }; s.next[2] = T + 70 + Math.random() * 40 | 0; }
  const blocked = i => i !== 1 && s.jobs[i] && s.holder >= 0 && s.holder !== i;
  // Before the fix, the communications task tends to arrive at the worst moment: that is what happened, rarely, on Mars.
  if (s.force && blocked(0) && !s.jobs[1] && Math.random() < 0.15) s.jobs[1] = { left: 34, rel: T };
  const boost = s.inherit && s.holder === 2 && blocked(0);
  const prio = i => i === 2 && boost ? 3.5 : hTasks[i].pri;
  let run = -1;
  for (let i = 0; i < 3; i++) if (s.jobs[i] && !blocked(i) && (run < 0 || prio(i) > prio(run))) run = i;
  const col = { state: [0, 1, 2].map(i => !s.jobs[i] ? 0 : i === run ? (i === 2 && boost ? 4 : 2) : blocked(i) ? 3 : 1), holder: s.holder };
  if (run >= 0) {
    const j = s.jobs[run];
    if (run !== 1 && s.holder < 0) s.holder = run;
    if (--j.left <= 0) { s.jobs[run] = null; if (s.holder === run) s.holder = -1; }
  }
  col.holder = s.holder >= 0 ? s.holder : col.holder;
  s.hist.push(col);
  if (s.hist.length > 900) s.hist.shift();
  if (s.jobs[0] && T - s.jobs[0].rel > 32) {
    s.resets++; s.snap = s.hist.slice(-260); s.dead = 40; s.jobs = [null, null, null]; s.holder = -1; s.flash = 1;
  }
  s.tick++;
}
const hStory = [
  [0, '4 July 1997', 'Pathfinder lands in Ares Vallis. Its computer runs VxWorks: the most urgent ready task always runs first, and tasks share an information bus behind a lock.'],
  [0.12, 'A few days later', 'Pathfinder starts gathering weather data, and the computer starts resetting itself, losing data each time.'],
  [0.45, 'At JPL', 'Engineers rerun the mission on a replica of the spacecraft with full tracing turned on. Early one morning, with everyone else gone home, the last engineer there catches a reset. The trace shows a priority inversion:'],
  [0.68, 'The fix', 'The lock had been created with priority inheritance turned off. The C interpreter used for debugging was still on board, so a short program is uploaded that switches it on, for this lock and two others like it.'],
  [0.8, 'After the upload', 'When bc_dist waits for the lock, the weather task borrows its priority, finishes and lets go. No more resets.']];
function pathfinderDraw(w, dt, f, W, H, k) {
  const p = progress(f, 600), fs = hFont(W, H, k), m = fs * 2.2, story = hStory.filter(s => p >= s[0]).pop(), i = hStory.indexOf(story);
  if (!st) {
    const shot = hSim(true, false, true);
    for (let n = 0; n < 50000 && !shot.snap; n++) hStep(shot);
    st = { snap: shot.snap || shot.hist.slice(-260), sim: null, mode: -1, acc: 0, flash: 0 };
  }
  const mode = i === 0 ? 0 : i === 1 ? 1 : i < 4 ? 2 : 3;
  if (mode !== st.mode) { st.mode = mode; st.sim = mode === 0 ? hSim(false, false, false) : mode === 1 ? hSim(true, false, true) : hSim(true, true, false); for (let n = 0; n < 400; n++) hStep(st.sim); st.sim.flash = 0; }
  if (mode !== 2) {
    st.acc += dt * (22 + 10 * slow);
    while (st.acc >= 1) { st.acc--; hStep(st.sim); }
  }
  st.flash = Math.max(st.sim.flash || 0, st.flash - dt * 0.7); st.sim.flash = 0;
  g.fillStyle = '#0b0807'; g.fillRect(0, 0, W, H);
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.fillStyle = '#d9825b'; g.font = sans(fs * 0.85, 700); g.fillText('MARS PATHFINDER  ·  1997', m, m + fs * 0.4);
  g.fillStyle = '#f1e6df'; g.font = sans(fs * 2.2, 300); g.fillText(story[1], m, m + fs * 3);
  g.fillStyle = '#b8a89e'; g.font = sans(fs * 1.05);
  hWrap(story[2], Math.min(W - 2 * m - fs * 6, fs * 46)).forEach((l, j) => g.fillText(l, m, m + fs * 5 + j * fs * 1.5));
  // Timing diagram: one lane per task, plus the lock.
  const wideP = W > H * 1.15, hist = mode === 2 ? st.snap : st.sim.hist, lx = m + fs * 11, lw = W - lx - m, top = H * 0.42, lane = Math.min(fs * 3.2, (H * 0.4) / 5);
  const n = Math.min(hist.length, mode === 2 ? hist.length : 360), cw = lw / (mode === 2 ? hist.length : 360);
  const cols = hist.slice(-n), x0 = lx + lw - n * cw;
  hTasks.forEach((tk, r) => {
    const y = top + r * lane;
    g.fillStyle = tk.col; g.font = sans(fs * 0.9, 700); g.fillText(tk.name, m, y + lane * 0.45);
    g.fillStyle = '#7d6f66'; g.font = sans(fs * 0.66, 500); g.fillText(tk.role, m, y + lane * 0.45 + fs);
    g.fillStyle = 'rgba(255,255,255,.04)'; g.fillRect(lx, y + lane * 0.15, lw, lane * 0.6);
    cols.forEach((c, j) => {
      const x = x0 + j * cw;
      if (c.reset) return;
      const s = c.state[r];
      if (s === 2 || s === 4) { g.fillStyle = s === 4 ? '#ffe08a' : tk.col; g.fillRect(x, y + lane * 0.15, cw + 0.5, lane * 0.6); }
      else if (s === 1) { g.fillStyle = tk.col + '55'; g.fillRect(x, y + lane * 0.42, cw + 0.5, lane * 0.06); }
      else if (s === 3) { g.fillStyle = '#ff5a4a'; g.fillRect(x, y + lane * 0.36, cw + 0.5, lane * 0.18); }
    });
  });
  const ly = top + 3 * lane;
  g.fillStyle = '#d9c7bb'; g.font = sans(fs * 0.9, 700); g.fillText('bus lock', m, ly + lane * 0.4);
  cols.forEach((c, j) => { if (!c.reset && c.holder >= 0) { g.fillStyle = hTasks[c.holder].col; g.fillRect(x0 + j * cw, ly + lane * 0.2, cw + 0.5, lane * 0.25); } });
  cols.forEach((c, j) => { if (c.reset) { g.fillStyle = 'rgba(255,70,50,.16)'; g.fillRect(x0 + j * cw, top, cw + 0.5, lane * 3.6); } });
  // Legend and annotations.
  let ky = ly + lane * 1.2;
  g.font = sans(fs * 0.72, 500);
  let kx = lx;
  [['#ffffff', 'running'], ['#ffffff55', 'ready, waiting for the processor'], ['#ff5a4a', 'blocked, waiting for the lock'], ['#ffe08a', 'running with borrowed priority'], ['rgba(255,70,50,.4)', 'watchdog reset']].forEach(([c, t]) => {
    if (kx > lx && kx + fs * 1.3 + g.measureText(t).width > W - m) { kx = lx; ky += fs * 1.4; }
    g.fillStyle = c; g.fillRect(kx, ky - fs * 0.6, fs * 0.9, fs * 0.6);
    g.fillStyle = '#9c8c82'; g.fillText(t, kx + fs * 1.3, ky);
    kx += fs * 3 + g.measureText(t).width;
  });
  if (mode === 2) {
    g.fillStyle = '#ff5a4a'; g.fillRect(lx + lw - 2 * k, top - fs * 0.4, 2 * k, lane * 3.4);
    g.font = sans(fs * 0.8, 700); g.textAlign = 'right'; g.fillText('RESET', lx + lw, top - fs * 0.8); g.textAlign = 'left';
    const notes = ['1  ASI/MET takes the bus lock', '2  bc_dist needs the lock and waits', '3  communications outranks ASI/MET, so ASI/MET cannot finish', '4  bc_dist misses its deadline: the watchdog resets everything'];
    g.fillStyle = '#f1e6df'; g.font = sans(fs * 0.95, 500);
    const rows = notes.flatMap(t => hWrap(t, wideP ? lw * 0.48 : W - lx - m));
    rows.forEach((t, j) => g.fillText(t, lx, ky + fs * 2.4 + j * fs * 1.5));
    if (i === 3) {
      const code = ['upload  →  C interpreter on board', 'priority inheritance on the bus lock:  FALSE  →  TRUE', 'the same for two other locks'], q = Math.min(1, (p - 0.68) / 0.08);
      g.font = mono(fs * 0.95); g.fillStyle = '#ffe08a';
      code.slice(0, Math.ceil(q * 3)).forEach((t, j) => g.fillText(t, wideP ? lx + lw * 0.5 : lx, ky + fs * (wideP ? 2.4 : 3.4 + rows.length * 1.5) + j * fs * 1.5, wideP ? lw * 0.5 : W - lx - m));
    }
  } else {
    g.fillStyle = '#9c8c82'; g.font = sans(fs * 0.85, 500);
    g.fillText(mode === 1 ? 'Resets so far: ' + st.sim.resets : mode === 3 ? 'Priority inheritance on. Resets since the upload: ' + st.sim.resets : 'Weather data not yet being gathered.', lx, ky + fs * 2.4);
  }
  if (st.flash > 0) {
    g.fillStyle = `rgba(255,60,40,${0.18 * st.flash})`; g.fillRect(0, 0, W, H);
    g.globalAlpha = Math.min(1, st.flash * 1.5); g.fillStyle = '#ffb4a8'; g.font = sans(fs * 1.3, 700);
    g.fillText('WATCHDOG  ·  bc_dist did not finish in time  ·  TOTAL SYSTEM RESET', lx, top - fs * 1.2);
    g.globalAlpha = 1;
  }
  g.fillStyle = '#4a3f39'; g.font = sans(fs * 0.68, 500);
  g.fillText('Reconstruction from the published accounts by Wind River (David Wilner) and JPL (Glenn Reeves). Timing simulated.', m, H - m * 0.55);
}
