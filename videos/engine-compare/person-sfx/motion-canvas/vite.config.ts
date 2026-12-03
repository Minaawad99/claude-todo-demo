import {defineConfig} from 'vite';
import mcPlugin from '@motion-canvas/vite-plugin';
import ffmpegPlugin from '@motion-canvas/ffmpeg';
// both packages are CommonJS, so the function can sit one level down under .default
const motionCanvas = (mcPlugin as any).default ?? mcPlugin;
const ffmpeg = (ffmpegPlugin as any).default ?? ffmpegPlugin;
export default defineConfig({
  plugins: [motionCanvas(), ffmpeg()],
  esbuild: {target: 'esnext'},
  build: {target: 'esnext'},
  // node_modules is a link to the shared install outside this folder
  server: {fs: {allow: [".", "../shared", "../../../_templates/people", "/home/user/engines/motion-canvas"]}},
  optimizeDeps: {esbuildOptions: {target: 'esnext'}},
});
