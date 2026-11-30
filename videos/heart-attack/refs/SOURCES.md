# «لو حسيت بوجع في دراعك الشمال وفكك» (أزمة القلب) — sources

## The idea
The user sent a reference reel («Sharp pain in your left arm and jaw? A cardiologist's 1-minute survival protocol»). We kept
its idea (a gentle warning, then three steps while the ambulance comes) and wrote our own script, drawings and sound.
Claims in the reel we dropped because they don't hold up: «exactly 10 minutes before the damage is irreversible» and
«every minute costs 7% of the heart muscle».

## Facts in the script (checked)
- Heart muscle starts dying within about 15–30 minutes of losing its blood supply (Wikipedia «Myocardial infarction»,
  citing Davidson's Principles and Practice of Medicine) — said as «حوالي نص ساعة».
- Symptoms: chest pressure, pain spreading to the arm, jaw, neck or back, cold sweat, nausea; women more often have no
  chest pain and feel tired, short of breath, or have neck/arm/back pain (Wikipedia «Myocardial infarction»; AHA
  scientific statement «Acute Myocardial Infarction in Women», Circulation 2016).
- Call the ambulance first and don't drive yourself (AHA and British Heart Foundation first-aid advice). Egypt's ambulance: 123.
- Aspirin: chew about 300 mg (325 mg regular, or four low-dose tablets) if not allergic and not on a blood thinner, while
  waiting for help (AHA «Aspirin and Heart Attack»). Chewing reaches the antiplatelet effect about twice as fast as
  swallowing whole (Feldman & Cryer, Am J Cardiol 1999: ~5 min chewed vs ~12 min swallowed).
- Sit half up, back supported, knees bent; don't lie flat; loosen tight clothes; leave the door open; stay still
  (British Heart Foundation / St John Ambulance heart-attack first aid).
- «Cough CPR» is a 1999 hoax e-mail; neither the AHA nor the Red Cross endorses it for a heart attack (Wikipedia «Cough CPR»).
- About 1 heart attack in 5 is silent (AHA Heart Disease and Stroke Statistics: about 170,000 of 805,000 US heart attacks a year).
Note: heart.org, cdc.gov and bhf.org.uk were blocked from this environment; those points were checked against Wikipedia
pages that cite them and against the cited papers' known figures.

## Drawings
- The heart, anterior view (superior vena cava, aortic arch, pulmonary trunk; right coronary artery, left anterior
  descending artery, circumflex), after Wikimedia Commons «Coronary arteries.svg» (CC BY-SA), drawn in our own hand in
  the look of «طب إزاي؟» v17 (videos/_reference/tabizzay/sheets/v17.jpg).
- The artery cut open lengthwise (wall, plaque, clot, platelets, red cells), textbook atherothrombosis diagrams.
- People: the shared person kit `videos/_templates/people/person.js` (the man at home, the woman preset).

## Sound
Narrator: Gemini TTS (Puck, gemini-3.8-flash-tts), style in ../style.txt. Effects: the «اسكتش» kit
(`videos/_templates/sketch/sfx/`), `audio/sfx.py` synthesized effects, and the recordings from «لو حد شرق قدامك»
(videos/choking/sfx, credited in videos/choking/refs/SOURCES.md): px-heartbeat (Dragon Studio 372448), px-cough
(fnx_sound 287345), px-dial (freesound_community 26684), px-siren (freesound_community 6108), px-exhale
(freesound_community 106654). No music.
