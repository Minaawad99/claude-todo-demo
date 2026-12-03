import {Circle, Layout, Line, makeScene2D, Node, Path, Rect, Txt} from '@motion-canvas/2d';
import {all, createRef, delay, easeInOutQuad, easeInOutSine, easeOutBack, easeOutCubic, waitFor} from '@motion-canvas/core';

// the «اسكتش» palette, same in all three engines
const C = {paper: '#eee5d0', ink: '#2a2016', orange: '#bd552f', blue: '#4a6f8a', olive: '#5e653a', tan: '#ddd2b8', gum: '#e2b9a6'};
const F = 'Noto Sans Arabic';

// Motion Canvas: (0,0) is the centre of the frame, and the animation is a generator played in order.
// The drawing sits in a node moved by (-540,-960) so it can use the same coordinates as the SVG in the other two.
export default makeScene2D(function* (view) {
  view.fill(C.paper);
  const dia = createRef<Node>(), tooth = createRef<Node>(), eat = createRef<Node>(), newBone = createRef<Rect>();
  const arrow = createRef<Node>(), labR = createRef<Node>(), labL = createRef<Node>();
  const hook = createRef<Node>(), h1 = createRef<Txt>(), h2 = createRef<Txt>(), h3 = createRef<Txt>();
  const fact = createRef<Layout>(), num = createRef<Layout>();
  const dots = [[676, 1000], [668, 1110], [652, 1220], [636, 1320]].map(() => createRef<Circle>());
  const dotXY = [[676, 1000], [668, 1110], [652, 1220], [636, 1320]];

  view.add(
    <>
      <Rect width={996} height={1836} stroke={C.ink} lineWidth={3} />
      <Txt y={-870} text="Motion Canvas" fontFamily={F} fontWeight={700} fontSize={30} fill="#6f6556" />
      <Node ref={dia} position={[-540, -1080]} opacity={0}>
        <Rect x={540} y={1200} width={700} height={600} radius={40} fill={C.tan} stroke={C.ink} lineWidth={5} />
        <Path data="M190 900 Q350 850 430 880 L650 880 Q730 850 890 900 L890 940 L190 940 Z" fill={C.gum} stroke={C.ink} lineWidth={4} />
        <Rect ref={newBone} x={430} y={1145} width={0} height={430} offset={[-1, 0]} fill="#e7e3c6" clip>
          {Array.from({length: 34}, (_, i) => (
            <Line points={[[i * 16 - 440, -215], [i * 16 - 10, 215]]} stroke={C.olive} lineWidth={5} />
          ))}
        </Rect>
        <Node ref={tooth}>
          <Path data="M432 900 L474 1368 Q540 1440 606 1368 L648 900" stroke={C.blue} lineWidth={16} />
          <Path data="M430 700 Q430 640 490 640 L590 640 Q650 640 650 700 L640 900 L600 1360 Q540 1420 480 1360 L440 900 Z" fill="#fbf7ee" stroke={C.ink} lineWidth={6} />
          <Rect x={540} y={760} width={70} height={60} radius={8} fill={C.orange} stroke={C.ink} lineWidth={4} />
        </Node>
        <Line points={[[120, 760], [960, 760]]} stroke={C.ink} lineWidth={7} />
        <Node ref={eat}>
          {dotXY.map(([x, y], i) => <Circle ref={dots[i]} x={x} y={y} size={0} fill={C.orange} />)}
        </Node>
        <Node ref={arrow} opacity={0} x={-40}>
          <Line points={[[680, 720], [850, 720]]} stroke={C.orange} lineWidth={10} lineCap="round" />
          <Line points={[[830, 690], [870, 720], [830, 750]]} stroke={C.orange} lineWidth={10} lineCap="round" lineJoin="round" />
          <Txt x={770} y={662} text="السلك بيشدّ" fontFamily={F} fontWeight={700} fontSize={40} fill={C.orange} />
        </Node>
        <Node ref={labR} opacity={0}>
          <Line points={[[700, 1200], [760, 1540]]} stroke={C.ink} lineWidth={3} />
          <Txt x={760} y={1575} text="عضم بيتشال" fontFamily={F} fontWeight={700} fontSize={40} fill={C.orange} />
        </Node>
        <Node ref={labL} opacity={0}>
          <Line points={[[450, 1200], [330, 1540]]} stroke={C.ink} lineWidth={3} />
          <Txt x={330} y={1575} text="عضم جديد" fontFamily={F} fontWeight={700} fontSize={40} fill={C.olive} />
        </Node>
      </Node>
      <Node ref={hook} y={-463}>
        <Txt ref={h1} y={-75} opacity={0} text="…لو شلت التقويم" /* canvas lays text out left to right: the ellipsis is written first to land on the left */ fontFamily={F} fontWeight={900} fontSize={70} fill={C.ink} />
        <Txt ref={h2} y={30} opacity={0} text="إيه اللي يمنع سنانك" fontFamily={F} fontWeight={900} fontSize={70} fill={C.ink} />
        <Txt ref={h3} y={135} opacity={0} text="ترجع مكانها؟" fontFamily={F} fontWeight={900} fontSize={70} fill={C.orange} />
      </Node>
      {/* canvas text has no right-to-left layout of mixed runs, so the line is built right to left by hand */}
      <Layout ref={fact} layout y={600} gap={16} alignItems="center" opacity={0}>
        <Txt text="في الشهر" fontFamily={F} fontWeight={700} fontSize={46} fill={C.ink} />
        <Layout ref={num} layout gap={14} alignItems="center" scale={1.6}>
          <Txt text="مم" fontFamily={F} fontWeight={900} fontSize={76} fill={C.orange} />
          <Txt text="1" fontFamily={F} fontWeight={900} fontSize={76} fill={C.orange} />
        </Layout>
        <Txt text="السنة بتمشي حوالي" fontFamily={F} fontWeight={700} fontSize={46} fill={C.ink} />
      </Layout>
    </>,
  );

  const rise = (t: Txt, y: number) => all(t.opacity(1, 0.5, easeOutCubic), t.y(y, 0.5, easeOutCubic));
  yield* all(
    waitFor(12),
    delay(0.2, rise(h1(), -105)),
    delay(1.0, rise(h2(), 0)),
    delay(1.8, rise(h3(), 105)),
    delay(3.0, all(hook().y(-653, 0.8, easeInOutQuad), hook().scale(0.68, 0.8, easeInOutQuad))),
    delay(3.2, all(dia().opacity(1, 0.8, easeOutCubic), dia().y(-1140, 0.8, easeOutCubic))),
    delay(4.2, all(arrow().opacity(1, 0.5), arrow().x(0, 0.5))),
    delay(4.6, all(
      tooth().x(70, 4.4, easeInOutSine),
      eat().x(70, 4.4, easeInOutSine),
      newBone().width(70, 4.4, easeInOutSine),
    )),
    ...dots.map((d, i) => delay(4.8 + i * 0.25, d().size(30, 0.4, easeOutBack))),
    delay(5.6, labR().opacity(1, 0.4)),
    delay(6.8, labL().opacity(1, 0.4)),
    delay(9.0, all(fact().opacity(1, 0.5), fact().y(570, 0.5, easeOutCubic), num().scale(1, 0.5, easeOutBack))),
  );
});
