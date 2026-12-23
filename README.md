# video-ck

Video motion graphics dengan [Remotion](https://www.remotion.dev/).

## Setup

Perlu Node.js 18+, FFmpeg dan yt-dlp.

```bash
npm install
```

```bash
# macOS
brew install ffmpeg yt-dlp
```

```bash
# Ubuntu / Debian
sudo apt-get install -y ffmpeg pipx && pipx install yt-dlp
```

## Guna

| Arahan | Fungsi |
| --- | --- |
| `npm run dev` | Buka Remotion Studio untuk preview |
| `npm run render` | Render `TestVideo` ke `out/test.mp4` |
| `npm run render:duduk` | Render video "Duduk antara dua sujud" (9:16) ke `out/duduk-antara-dua-sujud.mp4` |
| `npm run typecheck` | Semak TypeScript |

- `src/Root.tsx`: senarai composition (saiz, fps, tempoh)
- `src/TestVideo.tsx`: video test 5 saat
- `src/duduk/`: video "Duduk antara dua sujud"; suara Ck dalam `public/audio/`, masa setiap perkataan dalam `words.json`
- `scripts/build-words.py`: jana semula `words.json` daripada masa perkataan ElevenLabs
- `scripts/stills.mjs`: ambil gambar semakan pada saat tertentu
- `public/`: gambar, audio dan klip untuk digunakan dalam video
- `downloads/`: tempat simpan muat turun yt-dlp (tidak masuk git)

Remotion muat turun Chrome sendiri semasa render pertama. Untuk guna Chrome
headless yang sedia ada, set `REMOTION_BROWSER` kepada path fail tersebut.
