import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

type Props = {title: string; subtitle: string};

const BARS = ['#ff5a3c', '#ffb627', '#2ec4b6'];
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const TestVideo = ({title, subtitle}: Props) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames, width} = useVideoConfig();

  const line = interpolate(frame, [30, 60], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const subtitleIn = interpolate(frame, [45, 65], [0, 1], clamp);
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames - 1],
    [1, 0],
    clamp,
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#10131a', fontFamily: 'sans-serif'}}>
      <Audio src={staticFile('test-audio.wav')} />
      <AbsoluteFill style={{opacity: fadeOut}}>
        {/* Coloured bars sweep across, then the title lands behind them */}
        {BARS.map((color, i) => {
          const x = interpolate(frame, [i * 5, i * 5 + 35], [-width, width], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          });
          return (
            <div
              key={color}
              style={{
                position: 'absolute',
                top: `${(i * 100) / 3}%`,
                height: '33.4%',
                width: '100%',
                backgroundColor: color,
                transform: `translateX(${x}px)`,
              }}
            />
          );
        })}

        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div style={{display: 'flex', fontSize: 220, fontWeight: 800, color: 'white'}}>
            {title.split('').map((char, i) => {
              const enter = spring({
                frame: frame - 20 - i * 3,
                fps,
                config: {damping: 12},
              });
              return (
                <span
                  key={i}
                  style={{
                    whiteSpace: 'pre',
                    opacity: Math.min(1, enter),
                    transform: `translateY(${(1 - enter) * 160}px)`,
                  }}
                >
                  {char}
                </span>
              );
            })}
          </div>
          <div
            style={{
              width: 900,
              height: 10,
              marginTop: 20,
              backgroundColor: BARS[0],
              transform: `scaleX(${line})`,
            }}
          />
          <div
            style={{
              marginTop: 50,
              fontSize: 56,
              color: '#c9d1e0',
              opacity: subtitleIn,
              transform: `translateY(${(1 - subtitleIn) * 30}px)`,
            }}
          >
            {subtitle}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
