// Motion Canvas plays one audio file per project, so the cues of shared/scene.js are mixed into public/sfx-mix.wav
// with ffmpeg (Remotion places each cue as its own <Audio> instead). Run from this folder: node mix-sfx.cjs
const fs = require('fs'), {execFileSync} = require('child_process');
global.window = {};
eval(fs.readFileSync('../../../_templates/people/person.js', 'utf8'));
eval(fs.readFileSync('../shared/scene.js', 'utf8'));
const cues = window.SCENE.cues, args = ['-loglevel', 'error', '-y'], fl = [];
cues.forEach((q, i) => {
  const ms = Math.round(q.t * 1000);
  args.push('-i', '../shared/sfx/' + q.file);
  fl.push(`[${i}:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=${q.from}:${q.from + q.dur},asetpts=PTS-STARTPTS,` +
    `afade=t=out:st=${Math.max(0, q.dur - 0.05)}:d=0.05,volume=${q.gain},adelay=${ms}|${ms}[a${i}]`);
});
fl.push(cues.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${cues.length}:normalize=0,apad=whole_dur=${window.SCENE.DUR},atrim=0:${window.SCENE.DUR}[out]`);
execFileSync('ffmpeg', [...args, '-filter_complex', fl.join(';'), '-map', '[out]', 'public/sfx-mix.wav'], {stdio: 'inherit'});
console.log('public/sfx-mix.wav:', cues.length, 'cues');
