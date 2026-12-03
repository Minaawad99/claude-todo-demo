# «ليه بشرتك بتتغير كل أسبوع؟» — sources

Inspired by a reference reel the user sent (an English skincare video on the skin across the 4 weeks of the cycle). The
script, drawings and narration are our own; nothing was copied.

## Facts in the script (checked)
- Skin across the cycle: driest in the first week; sebum rises in the luteal phase; premenstrual acne flares in 44–63 %
  of women with acne (Stoll et al.; Lucky et al., Arch Dermatol 1997), tied to falling estrogen and progesterone and the
  relatively higher androgens in the late luteal phase. Reviews: «The menstrual cycle and the skin» (Clin Exp Dermatol
  2015, PubMed 25683236); «The effect of the menstrual cycle on acne» (PubMed 11712049); «Cyclic catamenial dermatoses»
  (PubMed 24199187). The role of progesterone itself on the glands is debated, so the script says sebum goes up «with it»,
  not that it switches the glands on.
- Estrogen raises skin water content and collagen (dermatology reviews, e.g. PMC4142818).
- Hormonal acne in adult women sits mostly on the lower face, chin and jawline (dermatology consensus; the script says «غالبًا»).
- Basal body temperature rises after ovulation because of progesterone, by about 0.2–0.5 °C (Cleveland Clinic: 0.22–0.56 °C;
  Wikipedia «Basal body temperature»; PubMed 6421622). The script says «لحد نص درجة».
- Benzoyl peroxide as a spot treatment and hydrocolloid pimple patches; salicylic acid (BHA) cleansers for oily weeks.
  (Adapalene from the reference reel was left out: it is used on the whole face, not as a spot treatment.)

## Drawings (real anatomy and real photos, redrawn in our own hand with Rough.js)
- Skin block, epidermis with dermal papillae, dermis vessels, fat lobules: «Skin layers.png», Madhero88, CC BY-SA 3.0, Wikimedia Commons.
- Pilosebaceous unit (canal, lobulated sebaceous gland, sebum, bulb): «Hair follicle-en.svg», NIH, public domain; and the
  micrographs «407 Sebaceous Glands.jpg» (OpenStax, CC BY 4.0) and «Insertion of sebaceous glands into hair shaft x10.jpg» (Commons).
- Comedone and inflamed papule/pustule: «Comedo (hy).png», Wikimedia Commons.
- Hormone curves (estradiol, progesterone over 28 days): «Hormones estradiol, progesterone, LH and FSH during menstrual cycle.svg»,
  Wikimedia Commons (average data); redrawn as smooth relative curves.
- Hormonal acne zone (chin and jaw): «Illustration of acne zones on a black woman’s face.jpg», Commons (only the lower-face zone was used).
- Pimple patch: «Hydrocolloid dressing on finger (cropped).jpg», Commons.
- People: the shared person kit (`videos/_templates/people/person.js`), the woman preset and a woman doctor (the user's rule for women's topics).
- Drawing library: Rough.js 4.6.6 (MIT), `videos/lib/rough.min.js`.

## Sound
Narrator: Gemini TTS (Puck, gemini-3.8-flash-tts), style in ../style.txt. Effects: the «اسكتش» kit
(`videos/_templates/sketch/sfx/`) and `audio/sfx.py` synthesized effects. No music.
