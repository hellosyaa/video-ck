import {Composition} from 'remotion';
import {DudukVideo} from './duduk/DudukVideo';
import {DURATION} from './duduk/timeline';
import {TestVideo} from './TestVideo';

const FPS = 30;

export const Root = () => (
  <>
  <Composition
    id="TestVideo"
    component={TestVideo}
    durationInFrames={5 * FPS}
    fps={FPS}
    width={1920}
    height={1080}
    defaultProps={{title: 'video-ck', subtitle: 'Motion video dengan Remotion'}}
  />
  <Composition id="DudukAntaraDuaSujud" component={DudukVideo} durationInFrames={Math.round(DURATION * FPS)} fps={FPS} width={1080} height={1920} />
  </>
);
