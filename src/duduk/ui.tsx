import {createContext, useContext, type CSSProperties, type ReactNode} from 'react';
import {Easing, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from './font';
import {chunk, FPS, type Scene} from './timeline';

loadFont('Bricolage', staticFile('fonts/bricolage-grotesque-latin-400-normal.woff2'), '400');
loadFont('Bricolage', staticFile('fonts/bricolage-grotesque-latin-600-normal.woff2'), '600');
loadFont('Bricolage', staticFile('fonts/bricolage-grotesque-latin-800-normal.woff2'), '800');
loadFont('AmiriQuran', staticFile('fonts/amiri-quran-arabic-400-normal.woff2'), '400');

export const C = {
  pale: '#DCE8E1',
  mid: '#9DBDB0',
  deep: '#0E2B26',
  deeper: '#081C19',
  line: '#2C5A50',
  red: '#F0593A',
  gold: '#F4C44F',
  white: '#F7FBF8',
};
export const SANS = 'Bricolage';
export const ARAB = 'AmiriQuran';

/** Masa global (saat); setiap babak dipasang dalam Sequence, jadi offset dihantar turun. */
export const Offset = createContext(0);
export const useT = () => useCurrentFrame() / FPS + useContext(Offset);

export const ease = Easing.bezier(0.22, 1, 0.36, 1);
/** 0→1 bermula pada saat `from`, selama `dur`. */
export const ramp = (t: number, from: number, dur = 0.6, e = ease) =>
  interpolate(t, [from, from + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: e,
  });

export const Rise = ({from, children, style, y = 40}: {from: number; children: ReactNode; style?: CSSProperties; y?: number}) => {
  const p = ramp(useT(), from);
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * y}px)`, ...style}}>{children}</div>;
};

export const CAPTION_TOP = 1432;

export const Captions = ({scene, dark = true}: {scene: Scene; dark?: boolean}) => {
  const t = useT();
  const lines = chunk(scene.words.filter((w, i) => !(w.ar && i === 0)));
  let i = -1;
  lines.forEach((l, k) => {
    if (t >= l[0].s - 0.12) i = k;
  });
  const line = lines[i];
  if (!line) return null;
  const inP = ramp(t, line[0].s - 0.12, 0.25);
  return (
    <div
      style={{
        position: 'absolute',
        top: CAPTION_TOP,
        left: 90,
        right: 90,
        minHeight: 190,
        textAlign: 'center',
        textWrap: 'balance',
        fontFamily: SANS,
        fontWeight: 600,
        fontSize: 70,
        lineHeight: 1.2,
        opacity: inP,
        transform: `translateY(${(1 - inP) * 14}px)`,
      }}
    >
      {line.map((w, k) => {
        const said = t >= w.s - 0.05;
        const base = dark ? C.white : C.deep;
        return (
          <span
            key={k}
            style={{
              color: base,
              opacity: said ? 1 : 0.38,
              ...(w.ar ? {fontFamily: ARAB, fontWeight: 400, direction: 'rtl', lineHeight: 1.5} : null),
            }}
          >
            {w.t}{' '}
          </span>
        );
      })}
    </div>
  );
};
