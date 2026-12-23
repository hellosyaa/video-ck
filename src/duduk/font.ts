import {continueRender, delayRender} from 'remotion';

export const loadFont = (family: string, url: string, weight: string) => {
  if (typeof document === 'undefined') return;
  const handle = delayRender(`Font ${family} ${weight}`);
  new FontFace(family, `url(${url})`, {weight})
    .load()
    .then((f) => {
      document.fonts.add(f);
      continueRender(handle);
    })
    .catch((err) => {
      throw err;
    });
};
