import { continueRender, delayRender, staticFile } from 'remotion';

export const FONT = {
  caption: 'Mukta',
  title: 'Rozha',
  memory: 'Tiro',
  hand: 'Yatra',
  bubbly: 'Baloo2',
  pen: 'Kalam',
};

const FILES = [
  { family: FONT.caption, file: 'fonts/Mukta-ExtraBold.ttf', weight: '800' },
  { family: FONT.title, file: 'fonts/RozhaOne-Regular.ttf', weight: '400' },
  { family: FONT.memory, file: 'fonts/TiroDevanagariHindi-Regular.ttf', weight: '400' },
  { family: FONT.hand, file: 'fonts/YatraOne-Regular.ttf', weight: '400' },
  { family: FONT.bubbly, file: 'fonts/Baloo2-Variable.ttf', weight: '400 800' },
  { family: FONT.pen, file: 'fonts/Kalam-Bold.ttf', weight: '700' },
];

const handle = delayRender('Loading Devanagari fonts');
Promise.all(
  FILES.map((f) =>
    new FontFace(f.family, `url(${staticFile(f.file)})`, { weight: f.weight }).load().then((face) => {
      document.fonts.add(face);
    }),
  ),
)
  .then(() => continueRender(handle))
  .catch((err) => {
    console.error(err);
    continueRender(handle);
  });
