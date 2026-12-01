// Instagram Story card for बत्ती मत बुझाना भाग 2: "PART 2 आ गया". Picture = the reel cover's: "भैया बु" scratched
// into the lantern soot beside Deepu's lit face (moved down to sit under the title).
import React from 'react';
import { StoryPromo } from '../lib/story-promo';
import { Soot2 } from '../lib/bm-p2';

export const S7Story2: React.FC = () => (
  <StoryPromo
    picture={<Soot2 t={2.4} smudge={0.72} face={1} nail={1} bu={1} z={1.2} fx={520} fy={760} />}
    pictureFilter="brightness(1.7) contrast(1.12)"
    badge="● नया PART 2 आ गया"
    title="बत्ती मत बुझाना"
    partLine="भाग 2 · बिना परछाईं"
    pill="मुन्नी: रात 2/3"
  />
);
