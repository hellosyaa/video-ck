import {Composition} from 'remotion';
import {Terengganu, TOTAL} from './Terengganu';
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
    <Composition
      id="Terengganu"
      component={Terengganu}
      durationInFrames={TOTAL}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="TerengganuMenegak"
      component={Terengganu}
      durationInFrames={TOTAL}
      fps={FPS}
      width={1080}
      height={1920}
    />
  </>
);
