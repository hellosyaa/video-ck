import '@fontsource/archivo/latin-700.css';
import '@fontsource/archivo/latin-900.css';
import {useEffect, useState} from 'react';
import {Audio} from '@remotion/media';
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {SCENES, type Photo, type Scene} from './terengganuData';

export const FPS = 30;
const LEAD = 8; // bingkai sebelum suara bermula
const GAP = 10; // bingkai selepas suara tamat
const OUTRO = 75; // kad penutup
const FADE = 10;
const YELLOW = '#ffd21f';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const out = Easing.out(Easing.cubic);

const sceneFrames = (s: Scene, i: number) =>
  LEAD + Math.ceil(s.voice * FPS) + GAP + (i === SCENES.length - 1 ? OUTRO : 0);
const STARTS = SCENES.map((_, i) =>
  SCENES.slice(0, i).reduce((sum, s, j) => sum + sceneFrames(s, j), 0),
);
export const TOTAL = SCENES.reduce((sum, s, i) => sum + sceneFrames(s, i), 0);

const file = (name: string) => staticFile(`terengganu/${name}`);

const useFonts = () => {
  const [handle] = useState(() => delayRender('Memuatkan fon'));
  useEffect(() => {
    Promise.all(['700', '900'].map((w) => document.fonts.load(`${w} 40px Archivo`)))
      .finally(() => continueRender(handle));
  }, [handle]);
};

const PhotoLayer = ({photo, length, flip, cut}: {photo: Photo; length: number; flip: boolean; cut: boolean}) => {
  const frame = useCurrentFrame();
  const p = frame / length;
  const zoom = flip ? 1.12 - 0.1 * p : 1.02 + 0.1 * p;
  const {width, height} = useVideoConfig();
  const u = Math.min(width, height) / 1080;
  return (
    <AbsoluteFill style={{opacity: cut ? 1 : interpolate(frame, [0, FADE], [0, 1], clamp)}}>
      <Img
        src={file(`${photo.file}.jpg`)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: photo.focus ?? '50% 50%',
          transform: `scale(${zoom})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(to bottom, rgba(4,20,28,.45) 0%, rgba(4,20,28,0) 16%, rgba(4,20,28,0) 40%, rgba(4,20,28,.88) 88%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 44 * u,
          right: 56 * u,
          fontSize: 22 * u,
          fontWeight: 700,
          color: 'rgba(255,255,255,.85)',
        }}
      >
        Foto: {photo.credit}
      </div>
    </AbsoluteFill>
  );
};

/** Teks naik dari bawah garis potong. */
const Rise = ({at, children}: {at: number; children: React.ReactNode}) => {
  const frame = useCurrentFrame();
  const y = interpolate(frame, [at, at + 14], [110, 0], {...clamp, easing: out});
  return (
    <div style={{overflow: 'hidden', paddingBottom: 12, marginBottom: -12}}>
      <div style={{transform: `translateY(${y}%)`}}>{children}</div>
    </div>
  );
};

const SceneView = ({scene, index}: {scene: Scene; index: number}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const portrait = height > width;
  const u = Math.min(width, height) / 1080;
  const length = sceneFrames(scene, index);
  const last = index === SCENES.length - 1;
  const voiceEnd = LEAD + scene.voice * FPS;
  const closing = last && frame >= LEAD + 10.45 * FPS;
  const each = length / scene.photos.length;

  const t = (frame - LEAD) / FPS;
  const current = scene.captions.filter(([start]) => t >= start).at(-1);
  const caption = frame > voiceEnd + GAP ? undefined : current;
  const captionIn = caption
    ? interpolate(t, [caption[0], caption[0] + 0.2], [0, 1], clamp)
    : 0;

  return (
    <AbsoluteFill>
      {scene.photos.map((photo, i) => (
        <Sequence key={photo.file} from={Math.round(i * each)}>
          <PhotoLayer photo={photo} length={each + FADE} flip={(index + i) % 2 === 1} cut={i === 0} />
        </Sequence>
      ))}

      {closing ? (
        <Sequence from={Math.ceil(LEAD + 10.45 * FPS)}>
          <Closing />
        </Sequence>
      ) : (
        <div
          style={{
            position: 'absolute',
            left: 72 * u,
            right: (portrait ? 130 : 72) * u,
            bottom: (portrait ? 330 : 64) * u,
          }}
        >
          {scene.name ? (
            <div style={{display: 'flex', alignItems: 'flex-end', gap: 34 * u}}>
              <Rise at={4}>
                <div
                  style={{
                    fontSize: 250 * u,
                    lineHeight: 0.8,
                    fontWeight: 900,
                    color: YELLOW,
                    paddingTop: 10 * u,
                  }}
                >
                  {scene.number}
                </div>
              </Rise>
              <div>
                <Rise at={12}>
                  <div style={{fontSize: 36 * u, fontWeight: 700, color: YELLOW}}>
                    {scene.place}
                  </div>
                </Rise>
                <Rise at={8}>
                  <div
                    style={{
                      fontSize: (portrait ? 98 : 116) * u,
                      lineHeight: 1.12,
                      fontWeight: 900,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {scene.name}
                  </div>
                </Rise>
              </div>
            </div>
          ) : null}
          <div
            style={{
              marginTop: 26 * u,
              height: (portrait ? 150 : 66) * (scene.name ? 1 : 1.35) * u,
              fontSize: (scene.name ? 50 : 66) * u,
              lineHeight: 1.25,
              fontWeight: 700,
              opacity: captionIn,
              textWrap: 'balance',
            }}
          >
            {caption?.[1]}
          </div>
        </div>
      )}

      <Sequence from={LEAD} layout="none">
        <Audio src={file(`vo-${index}.mp3`)} />
      </Sequence>
    </AbsoluteFill>
  );
};

const Closing = () => {
  const {width, height} = useVideoConfig();
  const u = Math.min(width, height) / 1080;
  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        backgroundColor: 'rgba(4,20,28,.35)',
      }}
    >
      <Rise at={0}>
        <div style={{fontSize: 90 * u, fontWeight: 900, color: YELLOW}}>Jom ke</div>
      </Rise>
      <Rise at={5}>
        <div
          style={{
            fontSize: (width > height ? 230 : 156) * u,
            lineHeight: 1.2,
            fontWeight: 900,
            letterSpacing: '-0.03em',
          }}
        >
          Terengganu
        </div>
      </Rise>
    </AbsoluteFill>
  );
};

export const Terengganu = () => {
  useFonts();
  const frame = useCurrentFrame();
  const end = interpolate(frame, [TOTAL - 18, TOTAL - 1], [1, 0], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: '#04141c'}}>
      <AbsoluteFill style={{opacity: end, color: 'white', fontFamily: 'Archivo, sans-serif'}}>
        {SCENES.map((scene, i) => (
          <Sequence key={i} from={STARTS[i]} durationInFrames={sceneFrames(scene, i)}>
            <SceneView scene={scene} index={i} />
          </Sequence>
        ))}
      </AbsoluteFill>
      <Audio
        src={file('muzik.mp3')}
        volume={(f) =>
          0.3 *
          interpolate(f, [0, 15], [0, 1], clamp) *
          interpolate(f, [TOTAL - 45, TOTAL - 1], [1, 0], clamp)
        }
      />
    </AbsoluteFill>
  );
};
