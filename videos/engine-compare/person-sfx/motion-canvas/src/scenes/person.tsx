import {Img, Layout, makeScene2D, SVG, Txt} from '@motion-canvas/2d';
import {createSignal, linear} from '@motion-canvas/core';
// the shared person kit, untouched, then the shared scene (both set globals on window)
import '../../../../../_templates/people/person.js';
import '../../../shared/scene.js';

const SCENE = (window as any).SCENE;
const F = 'Noto Sans Arabic';
// 'svg': Motion Canvas's own SVG node turns the kit's markup into canvas shapes every frame.
// 'img': the browser draws the kit's SVG as a picture, as in Remotion and HyperFrames.
const MODE = (new URLSearchParams(location.search).get('mode') || 'img') as 'svg' | 'img';
const wrap = (inner: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${inner}</svg>`;

// canvas text runs left to right: split a line into Arabic and Latin runs and lay them out right to left by hand
const runs = (s: string) => s.split(/([A-Za-z][A-Za-z ]*[A-Za-z])/).map(x => x.trim()).filter(Boolean).reverse();

export default makeScene2D(function* (view) {
  const t = createSignal(0);
  view.add(
    MODE === 'svg'
      ? <SVG width={1080} height={1920} svg={() => wrap(SCENE.frame(t()))} />
      : <Img width={1080} height={1920} src={() => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(wrap(SCENE.frame(t())))} />,
  );
  view.add(<Txt y={-870} text="Motion Canvas" fontFamily={F} fontWeight={700} fontSize={30} fill="#6f6556" />);
  SCENE.caps.forEach(([start, text]: [number, string], i: number) => {
    const end = i + 1 < SCENE.caps.length ? SCENE.caps[i + 1][0] : 99;
    const k = () => (t() >= start && t() < end ? Math.min(1, (t() - start) / 0.3) : 0);
    view.add(
      <Layout layout gap={16} alignItems="center" y={() => 680 + (1 - k()) * 20} opacity={k}>
        {runs(text).map(r => <Txt text={r} fontFamily={F} fontWeight={900} fontSize={58} fill="#2a2016" />)}
      </Layout>,
    );
  });
  yield* t(SCENE.DUR, SCENE.DUR, linear);
});
