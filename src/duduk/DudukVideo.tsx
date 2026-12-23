import type {ReactNode} from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile} from 'remotion';
import {Duduk, Sejadah} from './figures';
import {ILLUSTRATIONS} from './illustrations';
import {at, DOA, FPS, SCENES, SPEED, type Scene} from './timeline';
import {ARAB, C, Captions, ease, Offset, ramp, Rise, SANS, useT} from './ui';

const SPLIT = 850;
const SKIN = '#B98663';

const Arab = ({children, size, color}: {children: ReactNode; size: number; color: string}) => (
  <div dir="rtl" style={{fontFamily: ARAB, fontSize: size, lineHeight: 1.75, color, textAlign: 'center', whiteSpace: 'nowrap'}}>
    {children}
  </div>
);

/** Cahaya dari tingkap berbentuk mihrab, dengan orang duduk di atas sejadah. */
const Bilik = ({open, y = 0, light = C.pale, robe = C.deep}: {open: number; y?: number; light?: string; robe?: string}) => (
  <svg width={1080} height={1000} style={{position: 'absolute', top: y, left: 0, overflow: 'visible'}}>
    <defs>
      <clipPath id="buka"><rect x={540 - 330 * open} y={0} width={660 * open} height={1000} /></clipPath>
    </defs>
    <path clipPath="url(#buka)" d="M230 900 V400 C230 250 400 190 540 60 C680 190 850 250 850 400 V900 Z" fill={light} />
    <Sejadah x={220} y={900} w={640} color={C.red} stripe={C.gold} />
    <g transform="translate(318 420) scale(1.2)">
      <Duduk robe={robe} cap={C.gold} skin={SKIN} />
    </g>
  </svg>
);

const Intro = ({scene: s}: {scene: Scene}) => {
  const t = useT();
  const danger = ramp(t, at(s, 'bahaya') - 0.15, 0.5);
  const caught = ramp(t, at(s, 'kantoi') - 0.1, 0.35);
  return (
    <AbsoluteFill style={{background: C.deep}}>
      <Bilik open={1} y={390} light={caught > 0.4 ? C.red : danger > 0.4 ? C.gold : C.pale} />
      <div style={{position: 'absolute', top: 170, left: 90, right: 90, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 1.05, letterSpacing: -2, color: C.white}}>
        Duduk antara
        <br />
        dua sujud
      </div>
      <Captions scene={s} />
    </AbsoluteFill>
  );
};

const DoaScene = ({scene: s, n}: {scene: Scene; n: number}) => {
  const t = useT();
  const d = DOA[n];
  const Ill = ILLUSTRATIONS[n];
  const inP = n === 0 ? ramp(t, s.start, 0.7) : 1;
  return (
    <AbsoluteFill style={{background: C.deep}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: SPLIT, background: C.pale, transform: `translateY(${(1 - inP) * -SPLIT}px)`}}>
        <div style={{position: 'absolute', top: 150, left: 90, right: 90, display: 'flex', gap: 12}}>
          {DOA.map((_, i) => (
            <div key={i} style={{flex: 1, height: 12, background: '#B9D0C6'}}>
              <div style={{height: '100%', background: C.deep, width: `${i < n ? 100 : i === n ? 100 * ramp(t, s.start, s.end - s.start, (x) => x) : 0}%`}} />
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', top: 165, left: 0, right: 0}}>
          <Rise from={s.start + 0.15}>
            <Arab size={176} color={C.deep}>{d.ar}</Arab>
          </Rise>
          <Rise from={s.start + 0.45} style={{textAlign: 'center', fontFamily: SANS, fontSize: 54, color: '#3C6A5F', marginTop: 76}}>
            {d.rumi}
          </Rise>
          <Rise from={at(s, d.maksud.split(' ')[0]) - 0.15} style={{textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 92, letterSpacing: -2, color: C.deep, marginTop: 6}}>
            {d.maksud}
          </Rise>
        </div>
      </div>
      <svg width={1080} height={520} style={{position: 'absolute', top: SPLIT + 30, left: 0}}>
        <Ill scene={s} />
      </svg>
      <Captions scene={{...s, words: s.words.slice(1 + d.maksud.split(' ').length)}} />
    </AbsoluteFill>
  );
};

const Tipu = ({scene: s}: {scene: Scene}) => {
  const t = useT();
  const start = at(s, 'Dalam') - 0.1;
  const stop = at(s, '8', 1);
  const flip = ramp(t, at(s, 'Mulut') - 0.25, 0.6);
  const hati = ramp(t, at(s, 'hati') - 0.1, 0.5);
  const gap = (stop - start) / 7;
  return (
    <AbsoluteFill style={{background: C.deep}}>
      <AbsoluteFill style={{opacity: 1 - flip}}>
        <div style={{position: 'absolute', top: 190, left: 90, right: 90, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24}}>
          {DOA.map((d, i) => {
            const p = ramp(t, start + i * gap, 0.3);
            return (
              <div key={i} style={{height: 250, background: p > 0.5 ? C.red : C.line, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', fontFamily: SANS, color: C.white}}>
                <div style={{fontWeight: 800, fontSize: 58}}>{d.rumi}</div>
                <div style={{fontSize: 38, marginTop: 6, textDecoration: p > 0.5 ? 'line-through' : 'none', textDecorationThickness: 4}}>{d.maksud}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: flip}}>
        <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 690, background: C.pale, transform: `translateY(${(1 - flip) * -200}px)`}}>
          <div style={{position: 'absolute', bottom: 60, width: '100%', textAlign: 'center', fontFamily: SANS, fontWeight: 800, color: C.deep, fontSize: 190, lineHeight: 0.95, letterSpacing: -6}}>
            Mulut
            <br />
            minta
          </div>
        </div>
        <div style={{position: 'absolute', top: 690, left: 0, right: 0, height: 660, background: C.red, opacity: hati, transform: `translateY(${(1 - hati) * 160}px)`}}>
          <div style={{position: 'absolute', top: 100, width: '100%', textAlign: 'center', fontFamily: SANS, fontWeight: 800, color: C.white, fontSize: 190, lineHeight: 0.95, letterSpacing: -6}}>
            Hati
            <br />
            lawan
          </div>
        </div>
      </AbsoluteFill>
      <Captions scene={s} />
    </AbsoluteFill>
  );
};

/** Sejadah jadi pentas: langsir dibuka, lampu sorot. */
const Lakon = ({scene: s}: {scene: Scene}) => {
  const t = useT();
  const o = ramp(t, at(s, 'berlakon') - 0.5, 1.1);
  const folds = Array.from({length: 7}, (_, i) => i);
  const w = 540 - 370 * o;
  return (
    <AbsoluteFill style={{background: C.deeper}}>
      <svg width={1080} height={1380} style={{position: 'absolute'}}>
        <path d="M540 150 L210 1240 L870 1240 Z" fill={C.gold} opacity={0.22 * o} />
        <ellipse cx={540} cy={1240} rx={340} ry={36} fill={C.gold} opacity={0.5 * o} />
        <g transform="translate(320 750) scale(1.2)"><Duduk robe={C.pale} cap={C.gold} skin={SKIN} /></g>
        <rect y={1262} width={1080} height={118} fill={C.line} />
        {[0, 1].map((side) => (
          <g key={side} transform={side ? 'translate(1080 0) scale(-1 1)' : undefined}>
            {folds.map((i) => (
              <rect key={i} x={(i * w) / 7} y={150} width={w / 7 + 1} height={1112} fill={i % 2 ? '#D3482C' : C.red} />
            ))}
          </g>
        ))}
        <rect y={110} width={1080} height={90} fill="#B93A20" />
      </svg>
      <Captions scene={s} />
    </AbsoluteFill>
  );
};

const Serabut = ({scene: s}: {scene: Scene}) => {
  const t = useT();
  const draw = ramp(t, s.start + 0.1, 3.2, (x) => x);
  const dead = ramp(t, at(s, 'mati') - 0.1, 0.8);
  const pts = Array.from({length: 46}, (_, i) => {
    const a = i * 2.42, r = 150 + 190 * Math.abs(Math.sin(i * 1.7));
    return [540 + r * 1.15 * Math.cos(a), 520 + r * Math.sin(a)];
  });
  const path = pts.reduce((acc, [x, y], i) => {
    if (i === 0) return `M${x} ${y}`;
    const [px, py] = pts[i - 1];
    return `${acc} Q${px + (540 - px) * 0.5} ${py + 40} ${(px + x) / 2} ${(py + y) / 2}`;
  }, '');
  const waktu = ['Subuh', 'Zuhur', 'Asar', 'Maghrib', 'Isyak'];
  return (
    <AbsoluteFill style={{background: C.deep}}>
      <svg width={1080} height={1380} style={{position: 'absolute'}}>
        <path d={path} transform="translate(540 560) scale(2.1) translate(-540 -540)" fill="none" stroke={dead > 0.5 ? C.line : C.gold} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 1`} />
        {waktu.map((w, i) => {
          const p = ramp(t, at(s, '5') - 0.1 + i * 0.16, 0.35);
          const x = 140 + i * 200;
          return (
            <g key={w} opacity={p}>
              <circle cx={x} cy={1110} r={58} fill={dead > 0.12 * i + 0.1 ? 'none' : C.pale} stroke={dead > 0.12 * i + 0.1 ? C.line : C.pale} strokeWidth={6} />
              <text x={x} y={1226} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={42} fill={C.white}>{w}</text>
            </g>
          );
        })}
      </svg>
      <Captions scene={s} />
    </AbsoluteFill>
  );
};

const Mahkamah = ({scene: s}: {scene: Scene}) => {
  const t = useT();
  const open = ramp(t, s.start, 1.4);
  const aku = [
    {w: 'hina', l: 'Hamba yang hina'},
    {w: 'dosa', l: 'Banyak dosa'},
    {w: 'perlu', l: 'Banyak perlu'},
  ];
  const title = ramp(t, at(s, 'mahkamah') - 0.15, 0.6);
  const swap = ramp(t, at(s, 'Tempat') - 0.1, 0.5);
  return (
    <AbsoluteFill style={{background: C.deep}}>
      <Bilik open={open} y={400} />
      <div style={{position: 'absolute', top: 185, left: 0, right: 0, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 126, letterSpacing: -4, color: C.gold, opacity: title * (1 - swap)}}>
        Mahkamah kecil
      </div>
      {aku.map((a, i) => {
        const p = ramp(t, at(s, a.w) - 0.3, 0.5);
        return (
          <div key={a.w} style={{position: 'absolute', top: 160 + i * 100, left: 0, right: 0, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 82, letterSpacing: -2, color: i === 1 ? C.red : C.white, opacity: p, transform: `translateX(${(1 - p) * -40}px)`}}>
            {a.l}
          </div>
        );
      })}
      <Captions scene={s} />
    </AbsoluteFill>
  );
};

/** Suara mengalir, lalu tersekat. */
const Tekak = ({scene: s}: {scene: Scene}) => {
  const t = useT();
  const ar = s.words.find((w) => w.ar)!;
  const reveal = ramp(t, ar.s - 0.1, 1.5, ease);
  const choke = ramp(t, at(s, 'tekak') - 0.05, 0.8);
  const bars = 41;
  return (
    <AbsoluteFill style={{background: C.pale}}>
      <div style={{position: 'absolute', top: 260, left: 0, right: 0}}>
        <div style={{clipPath: `inset(-20% 0 -20% ${100 - 100 * reveal}%)`}}>
          <Arab size={220} color={C.deep}>{DOA[0].ar}</Arab>
        </div>
        <Rise from={at(s, 'ampun') - 0.2} style={{textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 92, letterSpacing: -2, color: C.deep, marginTop: 90}}>
          Ampuni aku
        </Rise>
      </div>
      <svg width={1080} height={400} style={{position: 'absolute', top: 920}}>
        {Array.from({length: bars}, (_, i) => {
          const near = Math.exp(-(((i - 26) / 5) ** 2));
          const live = 34 + 110 * Math.abs(Math.sin(i * 0.9 + t * 5) * Math.sin(i * 0.33 + t * 2.1));
          const calm = i > 26 ? 10 : 24 + 200 * near;
          const h = interpolate(choke, [0, 1], [live, calm]);
          return <rect key={i} x={95 + i * 21.8} y={200 - h / 2} width={12} height={h} rx={6} fill={choke > 0.4 && near > 0.35 && i <= 26 ? C.red : C.deep} />;
        })}
      </svg>
      <Captions scene={s} dark={false} />
    </AbsoluteFill>
  );
};

const Buku = ({scene: s}: {scene: Scene}) => {
  const t = useT();
  const open = ramp(t, at(s, 'Ada') - 0.3, 0.8);
  const cover = ramp(t, s.start + 0.1, 0.7);
  const rows = [
    {w: 'Arab', body: <Arab size={130} color={C.deep}>{DOA[0].ar}</Arab>},
    {w: 'Rumi', body: <div style={{fontFamily: SANS, fontSize: 76, color: '#3C6A5F'}}>{DOA[0].rumi}</div>},
    {w: 'maksud', body: <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, letterSpacing: -2, color: C.deep}}>{DOA[0].maksud}</div>},
  ];
  return (
    <AbsoluteFill style={{background: C.deep}}>
      <div style={{position: 'absolute', top: 210, left: 150, width: 780, height: 1080, perspective: 2600, opacity: cover, transform: `translateY(${(1 - cover) * 80}px)`}}>
        <div style={{position: 'absolute', inset: 0, background: C.white, borderRadius: '6px 18px 18px 6px', display: 'flex', flexDirection: 'column', justifyContent: 'space-evenly'}}>
          {rows.map((r, i) => (
            <Rise key={r.w} from={at(s, r.w) - 0.2} style={{textAlign: 'center', padding: '0 40px'}}>
              <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, color: C.red, marginBottom: i ? 6 : -10}}>{['Arab', 'Rumi', 'Maksud'][i]}</div>
              {r.body}
            </Rise>
          ))}
        </div>
        <div style={{position: 'absolute', inset: 0, transformOrigin: 'left center', transform: `rotateY(${-105 * open}deg)`, opacity: open > 0.92 ? 0 : 1, background: C.gold, borderRadius: '6px 18px 18px 6px', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 70px', fontFamily: SANS, fontWeight: 800, fontSize: 94, lineHeight: 1.02, letterSpacing: -4, color: C.deep}}>
          Sempurnakan
          <br />
          Solat
        </div>
      </div>
      <Captions scene={s} />
    </AbsoluteFill>
  );
};

const Akhir = ({scene: s}: {scene: Scene}) => {
  const t = useT();
  const all = at(s, 'seluruh');
  const open = ramp(t, s.start, 2.2);
  const heads = [
    {s: at(s, 'jangan'), l: ['Jangan', 'kejar']},
    {s: at(s, 'Duduk', 1), l: ['Duduk', 'betul-betul']},
    {s: at(s, 'Minta', 0), l: ['Minta', 'betul-betul']},
  ];
  const head = [...heads].reverse().find((h) => t >= h.s - 0.15);
  const fade = ramp(t, s.end - 0.6, 0.55);
  return (
    <AbsoluteFill style={{background: C.pale}}>
      <Bilik open={0.4 + 0.6 * open} y={400} light={C.white} />
      <div style={{position: 'absolute', top: 130, left: 60, right: 60, height: 300, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignContent: 'center', gap: '10px 44px', fontFamily: SANS, fontWeight: 800, letterSpacing: -1, color: C.deep}}>
        {t < all - 0.4 ? (
          <div style={{fontSize: 116, letterSpacing: -4, lineHeight: 1, textAlign: 'center', opacity: head ? ramp(t, head.s - 0.15, 0.4) : 0}}>
            {head?.l[0]}
            <br />
            {head?.l[1]}
          </div>
        ) : (
          DOA.map((d, i) => {
            const p = ramp(t, all - 0.3 + i * 0.13, 0.45);
            return <span key={i} style={{fontSize: 66, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>{d.short}</span>;
          })
        )}
      </div>
      <Captions scene={s} dark={false} />
      <AbsoluteFill style={{background: C.deep, opacity: fade}} />
    </AbsoluteFill>
  );
};

const VIEWS: Record<string, (p: {scene: Scene}) => ReactNode> = {
  intro: Intro, tipu: Tipu, lakon: Lakon, serabut: Serabut, mahkamah: Mahkamah, tekak: Tekak, buku: Buku, akhir: Akhir,
};

export const DudukVideo = () => (
  <AbsoluteFill style={{background: C.deep}}>
    <Audio src={staticFile('audio/narasi.mp3')} playbackRate={SPEED} />
    {SCENES.map((s) => {
      const from = Math.round(s.start * FPS);
      const n = s.id.startsWith('doa') ? Number(s.id.slice(3)) : -1;
      const View = VIEWS[s.id];
      return (
        <Sequence key={s.id} name={s.id} from={from} durationInFrames={Math.round(s.end * FPS) - from}>
          <Offset.Provider value={from / FPS}>
            {n >= 0 ? <DoaScene scene={s} n={n} /> : <View scene={s} />}
          </Offset.Provider>
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
