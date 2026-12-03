import {makeProject} from '@motion-canvas/core';
import braces from './scenes/braces?scene';

// canvas text needs the font loaded before the first frame is drawn
for (const w of [700, 900]) {
  const face = new FontFace('Noto Sans Arabic', `url(/fonts/NotoSansArabic-${w}.ttf)`, {weight: String(w)});
  document.fonts.add(await face.load());
}

export default makeProject({scenes: [braces]});
