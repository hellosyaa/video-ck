import raw from './words.json';

export type Word = {t: string; s: number; e: number; ar?: boolean};
export type Scene = {id: string; start: number; end: number; words: Word[]};

/** Kelajuan keseluruhan video (1 = rakaman asal). Suara, sari kata dan babak ikut nilai ini. */
export const SPEED = 1.15;

const words = (raw as Word[]).map((w) => ({...w, s: w.s / SPEED, e: w.e / SPEED}));
export const DURATION = 195.5 / SPEED;
export const FPS = 30;

export const DOA = [
  {ar: 'رَبِّ اغْفِرْ لِي', rumi: 'Rabbighfirli', maksud: 'Ampuni aku', short: 'Ampun'},
  {ar: 'وَارْحَمْنِي', rumi: 'Warhamni', maksud: 'Sayangi aku', short: 'Kasih sayang'},
  {ar: 'وَاجْبُرْنِي', rumi: 'Wajburni', maksud: 'Tutup aib aku', short: 'Aib ditutup'},
  {ar: 'وَارْفَعْنِي', rumi: 'Warfa’ni', maksud: 'Angkat darjat aku', short: 'Darjat'},
  {ar: 'وَارْزُقْنِي', rumi: 'Warzuqni', maksud: 'Beri aku rezeki', short: 'Rezeki'},
  {ar: 'وَاهْدِنِي', rumi: 'Wahdini', maksud: 'Beri aku petunjuk', short: 'Petunjuk'},
  {ar: 'وَعَافِنِي', rumi: 'Wa’afini', maksud: 'Sihatkan aku', short: 'Sihat'},
  {ar: 'وَاعْفُ عَنِّي', rumi: 'Wa’fu ‘anni', maksud: 'Maafkan aku', short: 'Maaf'},
];

const phrase = (p: string) => {
  const q = p.split(' ');
  const i = words.findIndex((_, k) => q.every((x, j) => words[k + j]?.t.startsWith(x)));
  if (i < 0) throw new Error(`Frasa tak jumpa: ${p}`);
  return i;
};
const arab = words.flatMap((w, i) => (w.ar ? [i] : [])).slice(0, 8);
const starts: [string, number][] = [
  ['intro', 0],
  ...arab.map((i, n): [string, number] => [`doa${n}`, i]),
  ['tipu', phrase('Kau nampak')],
  ['lakon', phrase('Aku bukan solat')],
  ['serabut', phrase('Patutlah')],
  ['mahkamah', phrase('Hari ni')],
  ['tekak', phrase('Sejak aku')],
  ['buku', phrase('Semua ni')],
  ['akhir', phrase('Bila kau duduk')],
];
const LEAD = 0.35;
export const SCENES: Scene[] = starts.map(([id, i], n) => {
  const next = starts[n + 1]?.[1];
  return {
    id,
    start: n === 0 ? 0 : words[i].s - LEAD,
    end: next === undefined ? DURATION : words[next].s - LEAD,
    words: words.slice(i, next),
  };
});

/** Saat (global) bila perkataan ke-n yang bermula dengan `w` disebut dalam babak. */
export const at = (scene: Scene, w: string, n = 0) => {
  const hit = scene.words.filter((x) => x.t.toLowerCase().startsWith(w.toLowerCase()))[n];
  if (!hit) throw new Error(`"${w}" #${n} tiada dalam ${scene.id}`);
  return hit.s;
};

/** Pecah kepada baris sari kata: ikut tanda baca, maksimum 9 perkataan. */
export const chunk = (ws: Word[]) => {
  const out: Word[][] = [];
  let cur: Word[] = [];
  ws.forEach((w, i) => {
    cur.push(w);
    const rest = ws.slice(i + 1).findIndex((x) => /[.,?]$/.test(x.t)) + 1;
    const hard = /[.?]$/.test(w.t) || (/,$/.test(w.t) && cur.length >= 2);
    if (hard || (cur.length >= 6 && rest >= 3) || cur.length >= 9) {
      out.push(cur);
      cur = [];
    }
  });
  if (cur.length) out.push(cur);
  return out;
};
