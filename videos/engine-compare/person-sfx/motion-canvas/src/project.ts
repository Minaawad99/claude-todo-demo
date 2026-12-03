import {makeProject} from '@motion-canvas/core';
import scene from './scenes/person?scene';
import audio from '../public/sfx-mix.wav';

for (const w of [700, 900]) {
  const face = new FontFace('Noto Sans Arabic', `url(/fonts/NotoSansArabic-${w}.ttf)`, {weight: String(w)});
  document.fonts.add(await face.load());
}

// one premixed sound track: Motion Canvas takes a single audio file per project
export default makeProject({scenes: [scene], audio});
