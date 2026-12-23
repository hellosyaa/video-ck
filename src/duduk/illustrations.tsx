import type {ReactNode} from 'react';
import {interpolate} from 'remotion';
import {Sejadah, Sujud} from './figures';
import {at, type Scene} from './timeline';
import {C, ramp, SANS, useT} from './ui';

type P = {scene: Scene};
const T = ({x, y, size = 40, fill = C.white, w = 600, anchor = 'middle', op = 1, children}: {
  x: number; y: number; size?: number; fill?: string; w?: number; anchor?: 'start' | 'middle' | 'end'; op?: number; children: ReactNode;
}) => (
  <text x={x} y={y} fontFamily={SANS} fontSize={size} fontWeight={w} fill={fill} textAnchor={anchor} opacity={op}>
    {children}
  </text>
);
const pop = (p: number, x: number, y: number) =>
  `translate(${x} ${y}) scale(${0.85 + 0.15 * p}) translate(${-x} ${-y})`;

/* Semua ilustrasi: kanvas 1080 x 520 */

/** Dosa → ampun → salam → dosa: pusingan yang tak habis. */
const Ampun = ({scene}: P) => {
  const t = useT();
  const go = at(scene, 'ulang');
  const cx = 540, cy = 265, r = 170;
  const show = ramp(t, at(scene, 'Aku', 0), 0.8);
  const turns = Math.max(0, t - go) * 0.42;
  const pt = (a: number) => [cx + r * Math.sin(a * 2 * Math.PI), cy - r * Math.cos(a * 2 * Math.PI)];
  const nodes = [
    {a: 0, label: 'Minta ampun', x: 540, y: 58, an: 'middle' as const},
    {a: 1 / 3, label: 'Bagi salam', x: 725, y: 368, an: 'start' as const},
    {a: 2 / 3, label: 'Dosa sama', x: 355, y: 368, an: 'end' as const},
  ];
  const [dx, dy] = pt(turns);
  return (
    <g opacity={show}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.line} strokeWidth={10} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.red} strokeWidth={10} strokeLinecap="round" pathLength={1}
        strokeDasharray={`${Math.min(1, turns)} 1`} transform={`rotate(-90 ${cx} ${cy})`} />
      {nodes.map((n) => {
        const [x, y] = pt(n.a);
        const d = Math.abs(((turns - n.a + 1.5) % 1) - 0.5);
        const hot = t > go && d < 0.1;
        return (
          <g key={n.label}>
            <circle cx={x} cy={y} r={hot ? 24 : 18} fill={n.a > 0.5 ? C.red : C.pale} />
            <T x={n.x} y={n.y} anchor={n.an} size={42}>{n.label}</T>
          </g>
        );
      })}
      <circle cx={dx} cy={dy} r={14} fill={C.gold} stroke={C.deep} strokeWidth={6} />
      <T x={cx} y={cy + 6} size={110} w={800} fill={C.gold}>{Math.floor(turns) + 1}×</T>
      <T x={cx} y={cy + 56} size={34} fill={C.mid}>ulang</T>
    </g>
  );
};

/** Lewat, laju, cincai. */
const Sayang = ({scene}: P) => {
  const t = useT();
  const items = [
    {w: 'lewat', label: 'Lewat'},
    {w: 'laju', label: 'Laju'},
    {w: 'cincai', label: 'Cincai'},
  ];
  return (
    <g>
      {items.map((it, i) => {
        const s = at(scene, it.w) - 0.45;
        const p = ramp(t, s, 0.5);
        const x = 200 + i * 340, y = 210;
        const k = Math.max(0, t - s);
        return (
          <g key={it.w} opacity={0.18 + 0.82 * p} transform={pop(p, x, y)}>
            <circle cx={x} cy={y} r={128} fill={p > 0.5 ? C.pale : 'none'} stroke={C.line} strokeWidth={6} />
            {i === 0 && (
              <g stroke={C.deep} strokeWidth={13} strokeLinecap="round" opacity={p}>
                <line x1={x} y1={y} x2={x} y2={y - 84} transform={`rotate(${k * 200} ${x} ${y})`} />
                <line x1={x} y1={y} x2={x} y2={y - 54} stroke={C.red} transform={`rotate(${120 + k * 17} ${x} ${y})`} />
              </g>
            )}
            {i === 1 && (
              <g opacity={p} fill={C.red}>
                {[0, 1, 2].map((n) => (
                  <path key={n} d={`M${x - 70 + n * 48} ${y - 46} l46 46 l-46 46 z`} opacity={0.3 + 0.7 * Math.max(0, Math.sin(k * 14 - n * 1.1))} />
                ))}
              </g>
            )}
            {i === 2 && (
              <path opacity={p} pathLength={1} strokeDasharray={`${ramp(t, s + 0.1, 0.9)} 1`} fill="none" stroke={C.deep} strokeWidth={11} strokeLinecap="round"
                d={`M${x - 80} ${y - 40} l50 74 l20 -96 l24 104 l36 -90 l10 78 l46 -60 M${x - 70} ${y + 62} l130 -14`} />
            )}
            <T x={x} y={y + 200} size={54} w={800} fill={p > 0.5 ? C.white : C.line}>{it.label}</T>
          </g>
        );
      })}
    </g>
  );
};

/** Aib orang bocor dalam group. */
const Aib = ({scene}: P) => {
  const t = useT();
  const msgs = [
    {s: at(scene, 'buka') - 0.2, me: true, text: 'Korang dah dengar pasal dia?', w: 650},
    {s: at(scene, 'gelak') - 0.3, me: false, text: 'Hahaha biar betul', w: 430},
    {s: at(scene, 'tersebar') - 0.5, me: false, text: 'Forwarded ke 3 group lain', w: 580},
  ];
  const hide = ramp(t, at(scene, 'minta', 1), 0.6);
  return (
    <g>
      {msgs.map((m, i) => {
        const p = ramp(t, m.s, 0.4);
        const x = m.me ? 960 - m.w : 120;
        const y = 20 + i * 122;
        return (
          <g key={i} opacity={p} transform={`translate(0 ${(1 - p) * 30})`}>
            <rect x={x} y={y} width={m.w} height={98} rx={26} fill={m.me ? C.gold : C.line} />
            <path d={m.me ? `M${x + m.w - 40} ${y + 90} l56 24 l-20 -50 z` : `M${x + 40} ${y + 90} l-56 24 l20 -50 z`} fill={m.me ? C.gold : C.line} />
            <T x={x + 34} y={y + 63} anchor="start" size={40} fill={m.me ? C.deep : C.white}>{m.text}</T>
          </g>
        );
      })}
      <g opacity={hide} transform={`translate(0 ${(1 - hide) * 30})`}>
        <rect x={120} y={400} width={840} height={98} rx={49} fill="none" stroke={C.red} strokeWidth={5} />
        <T x={540} y={464} size={44} w={800} fill={C.red}>Aib aku? Tolong tutup.</T>
      </g>
    </g>
  );
};

/** Dahi di sejadah, tapi bayang ego berdiri tegak. */
const Darjat = ({scene}: P) => {
  const t = useT();
  const sj = ramp(t, at(scene, 'dahi') - 0.3, 0.6);
  const eg = ramp(t, at(scene, 'ego') - 0.2, 1.6);
  const big = 1 + 0.12 * ramp(t, at(scene, 'bongkak') - 0.1, 1) + 0.12 * ramp(t, at(scene, 'lebih'), 1);
  const h = eg * big;
  return (
    <g>
      <g transform={`translate(360 470) scale(${0.9 + 0.1 * h} ${h}) translate(-360 -470)`} fill={C.red}>
        <path d="M300 470 L316 236 C318 196 336 178 372 174 C410 178 426 196 430 236 L446 470 Z" />
        <circle cx={373} cy={128} r={40} />
        <path d="M331 122 C329 88 346 72 374 72 C402 72 418 90 415 120 Z" />
        <path d="M318 214 L262 280 L322 330 L332 306 L298 280 L336 246 Z M428 214 L484 280 L424 330 L414 306 L448 280 L410 246 Z" />
      </g>
      <T x={250} y={150} anchor="end" size={64} w={800} fill={C.red} op={eg}>Ego</T>
      <g opacity={sj}>
        <Sejadah x={420} y={470} w={500} color={C.mid} stripe={C.deep} />
        <g transform="translate(450 150) scale(0.8)">
          <Sujud robe={C.pale} cap={C.gold} skin="#B98663" />
        </g>
        <T x={880} y={420} anchor="middle" size={48} w={800} fill={C.white}>Dahi</T>
      </g>
    </g>
  );
};

/** Bergantung pada bos, gaji, duit; dinding makin rapat. */
const Rezeki = ({scene}: P) => {
  const t = useT();
  const items = [
    {s: at(scene, 'bos'), label: 'Bos'},
    {s: at(scene, 'gaji'), label: 'Gaji'},
    {s: at(scene, 'duit'), label: 'Duit'},
  ];
  const sq = ramp(t, at(scene, 'kenapa') - 0.2, 1.5);
  const wall = interpolate(sq, [0, 1], [0, 300]);
  const k = 1 - 0.42 * sq;
  const bw = 200 - 66 * sq;
  return (
    <g>
      <g>
        {items.map((it, i) => {
          const p = ramp(t, it.s - 0.3, 0.5);
          const x = 440 + (i - 1) * 250 * k + 100 * (1 - bw / 200);
          const h = 200 + i * 55;
          return (
            <g key={it.label} opacity={p}>
              <rect x={x} y={470 - h * p} width={bw} height={h * p} fill={i === 2 ? C.gold : i === 1 ? C.mid : C.pale} />
              <T x={x + bw / 2} y={470 - h * p + 72} size={54} w={800} fill={C.deep}>{it.label}</T>
            </g>
          );
        })}
      </g>
      <line x1={60} x2={1020} y1={473} y2={473} stroke={C.line} strokeWidth={6} />
      <rect x={-10} y={0} width={wall} height={470} fill={C.red} />
      <rect x={1090 - wall} y={0} width={wall} height={470} fill={C.red} />
      <T x={540} y={110} size={72} w={800} op={ramp(t, at(scene, 'sempit') - 0.1, 0.4)}>Sempit</T>
    </g>
  );
};

/** Simpang dua: tahu mana satu, tetap belok ke sana. */
const Petunjuk = ({scene}: P) => {
  const t = useT();
  const show = ramp(t, at(scene, 'minta') - 0.2, 0.8);
  const go = ramp(t, at(scene, 'pilih') - 0.1, 0.8);
  const go2 = ramp(t, at(scene, 'buat') - 0.1, 1.4);
  const q = ramp(t, at(scene, 'kenapa') - 0.1, 0.5);
  const u = go * 0.55 + go2 * 0.4;
  // Bezier jalan kanan: (540,500) (540,300) (800,330) (830,130)
  const b = (a: number, c1: number, c2: number, d: number) =>
    (1 - u) ** 3 * a + 3 * (1 - u) ** 2 * u * c1 + 3 * (1 - u) * u * u * c2 + u ** 3 * d;
  const x = b(540, 540, 800, 830), y = b(465, 300, 330, 130);
  const stop = [ramp(t, at(scene, 'haram') - 0.1, 0.35), ramp(t, at(scene, 'salah') - 0.1, 0.35)];
  return (
    <g opacity={show}>
      <path d="M540 480 C540 300 280 330 250 130" fill="none" stroke={C.mid} strokeWidth={64} />
      <path d="M540 480 C540 300 800 330 830 130" fill="none" stroke={C.line} strokeWidth={64} />
      <path d="M540 480 C540 300 280 330 250 130" fill="none" stroke={C.pale} strokeWidth={5} strokeDasharray="26 24" />
      <rect x={95} y={44} width={310} height={86} rx={8} fill={C.pale} />
      <T x={250} y={102} size={44} w={800} fill={C.deep}>Jalan Allah</T>
      <g>
        <rect x={675} y={44} width={310} height={86} rx={8} fill={C.red} />
        <T x={830} y={102} size={44} w={800}>Larangan</T>
      </g>
      {['Haram', 'Salah'].map((s, i) => (
        <g key={s} opacity={stop[i]} transform={`rotate(${i ? 5 : -6} ${930} ${230 + i * 90})`}>
          <rect x={850} y={190 + i * 92} width={180} height={70} rx={6} fill="none" stroke={C.gold} strokeWidth={5} />
          <T x={940} y={239 + i * 92} size={40} w={800} fill={C.gold}>{s}</T>
        </g>
      ))}
      <circle cx={x} cy={y} r={24} fill={C.gold} stroke={C.deep} strokeWidth={7} />
      <T x={200} y={400} size={42} fill={C.white} op={q}>Dah ditunjuk</T>
    </g>
  );
};

/** Telefon penuh dicas, badan hampir kosong. */
const Sihat = ({scene}: P) => {
  const t = useT();
  const show = ramp(t, at(scene, 'minta') - 0.2, 0.7);
  const drain = ramp(t, at(scene, 'rosakkan') - 0.1, 1.8);
  const charge = ramp(t, at(scene, 'telefon') - 0.4, 1.2);
  const body = 0.86 - 0.78 * drain;
  const phone = 0.3 + 0.7 * charge;
  const H = 350;
  return (
    <g opacity={show}>
      <defs>
        <clipPath id="badan">
          <circle cx={320} cy={62} r={46} />
          <path d="M258 126 h124 c30 0 44 20 44 48 v112 c0 24 -34 24 -34 0 v-96 h-10 v210 c0 28 -44 28 -46 0 v-128 h-32 v128 c-2 28 -46 28 -46 0 v-210 h-10 v96 c0 24 -34 24 -34 0 v-112 c0 -28 14 -48 44 -48 z" />
        </clipPath>
        <clipPath id="fon"><rect x={672} y={44} width={206} height={H} rx={18} /></clipPath>
      </defs>
      <g clipPath="url(#badan)">
        <rect x={200} y={0} width={240} height={440} fill={C.line} />
        <rect x={200} y={440 - 430 * body} width={240} height={440} fill={body < 0.35 ? C.red : C.mid} />
      </g>
      <rect x={656} y={16} width={238} height={406} rx={34} fill="none" stroke={C.pale} strokeWidth={10} />
      <g clipPath="url(#fon)">
        <rect x={672} y={44 + H * (1 - phone)} width={206} height={H} fill={C.gold} />
      </g>
      <T x={320} y={505} size={56} w={800} fill={body < 0.35 ? C.red : C.white}>{`Badan ${Math.round(body * 100)}%`}</T>
      <T x={775} y={505} size={56} w={800} fill={C.gold}>{`Telefon ${Math.round(phone * 100)}%`}</T>
    </g>
  );
};

/** Dendam disusun tahun demi tahun, pintu maaf tertutup. */
const Maaf = ({scene}: P) => {
  const t = useT();
  const s = at(scene, 'simpan') - 0.2;
  const close = ramp(t, at(scene, 'hati') - 0.1, 0.9);
  const show = ramp(t, at(scene, 'tapi') - 0.2, 0.7);
  return (
    <g opacity={show}>
      <path d="M200 60 V470 H880 V60" fill="none" stroke={C.pale} strokeWidth={12} strokeLinejoin="round" />
      {Array.from({length: 12}, (_, i) => {
        const p = ramp(t, s + i * 0.15, 0.45);
        const row = Math.floor(i / 4), col = i % 4;
        const y = 370 - row * 102;
        return (
          <g key={i} opacity={p} transform={`translate(${222 + col * 160} ${y - (1 - p) * 180})`}>
            <rect width={152} height={92} rx={6} fill={i % 3 === 0 ? C.red : i % 3 === 1 ? C.line : C.mid} />
            <T x={76} y={62} size={46} w={800} fill={i % 3 === 2 ? C.deep : C.white}>{`${i + 1} thn`}</T>
          </g>
        );
      })}
      <g transform={`translate(${(1 - close) * -760} 0)`} opacity={close}>
        <rect x={180} y={28} width={720} height={48} rx={8} fill={C.gold} />
        <T x={540} y={65} size={36} w={800} fill={C.deep}>Tak nak maafkan</T>
      </g>
    </g>
  );
};

export const ILLUSTRATIONS = [Ampun, Sayang, Aib, Darjat, Rezeki, Petunjuk, Sihat, Maaf];
