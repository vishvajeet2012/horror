// Downloads the curated Mixkit SFX library into sound/ and soundeffect/.
// Mixkit Sound Effects Free License: free for commercial use (Instagram/YouTube OK), no attribution required.
//   node tools/download-assets.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// [target path, mixkit id, original title]
const ASSETS = [
  ['sound/ambience/terror-night-ambiance.mp3', 2481, 'Terror night ambiance'],
  ['sound/ambience/night-crickets-loop.mp3', 1789, 'Summer night crickets loop'],
  ['sound/ambience/crickets-night-nature.mp3', 2475, 'Crickets at night in nature'],
  ['sound/ambience/dark-room-tone.mp3', 3081, 'Dark cinematic room tone'],
  ['sound/ambience/horror-ambience.mp3', 2482, 'Horror ambience'],
  ['sound/ambience/scary-graveyard-wind.mp3', 1157, 'Scary graveyard wind'],
  ['sound/ambience/scary-wind.mp3', 1162, 'Scary wind'],
  ['sound/ambience/soft-wind-interior.mp3', 1173, 'Soft wind interior'],
  ['sound/ambience/creepy-tomb-ambience.mp3', 2500, 'Creepy tomb ambience'],

  ['sound/drones/drone-terror-ambience.mp3', 2749, 'Drone terror ambience'],
  ['sound/drones/creepy-organ-drone.mp3', 2746, 'Creepy organ drone'],
  ['sound/drones/drone-terror-long-organ.mp3', 2750, 'Drone terror long organ'],
  ['sound/drones/deep-cinematic-wind-hum.mp3', 1177, 'Deep cinematic wind hum'],
  ['sound/drones/suspense-mystery-bass.mp3', 685, 'Suspense mystery bass'],
  ['sound/drones/cinematic-suspense-ambience.mp3', 2510, 'Cinematic suspense ambience'],

  ['sound/music/haunted-slow-orchestra.mp3', 634, 'Haunted slow orchestra'],
  ['sound/music/spooky-wind-metal.mp3', 698, 'Spooky wind metal music'],

  ['soundeffect/impacts/hard-horror-hit.mp3', 565, 'Hard horror hit drum'],
  ['soundeffect/impacts/horror-impact.mp3', 773, 'Horror impact'],
  ['soundeffect/impacts/cinematic-whoosh-deep-impact.mp3', 1143, 'Cinematic whoosh deep impact'],
  ['soundeffect/impacts/big-cinematic-impact.mp3', 788, 'Big cinematic impact'],
  ['soundeffect/impacts/glass-hit-suspense.mp3', 677, 'Cinematic glass hit suspense'],
  ['soundeffect/impacts/glitchy-suspense-hit.mp3', 679, 'Glitchy cinematic suspense hit'],
  ['soundeffect/impacts/impact-thunder.mp3', 1286, 'Cinematic impact thunder'],
  ['soundeffect/impacts/deep-drum-heartbeat.mp3', 559, 'Horror deep drum heartbeat'],

  ['soundeffect/risers/terror-transition.mp3', 2484, 'Terror transition'],
  ['soundeffect/risers/terror-sweep.mp3', 2630, 'Terror sweep of darkness'],
  ['soundeffect/risers/horror-trailer-long-sweep.mp3', 561, 'Cinematic horror trailer long sweep'],
  ['soundeffect/risers/suspense-swell.mp3', 786, 'Cinematic suspense swell'],
  ['soundeffect/risers/trailer-suspense-swell.mp3', 678, 'Trailer cinematic suspense swell'],
  ['soundeffect/risers/horror-swish.mp3', 1495, 'Horror swish'],
  ['soundeffect/risers/mysterious-swoosh.mp3', 2615, 'Mighty mysterious swoosh'],
  ['soundeffect/risers/cinematic-wind-swell.mp3', 1170, 'Cinematic wind swell'],
  ['soundeffect/risers/rumbling-swell.mp3', 2664, 'Cinematic rumbling swell'],
  ['soundeffect/risers/flame-out-swoosh.mp3', 1461, 'Short wind swoosh'],

  ['soundeffect/foley/creaky-door-open.mp3', 195, 'Creaky door open'],
  ['soundeffect/foley/scary-wooden-door-opening.mp3', 190, 'Scary wooden door opening'],
  ['soundeffect/foley/creaky-closing-wood-door.mp3', 189, 'Creaky closing wood door'],
  ['soundeffect/foley/knocking-wooden-door.mp3', 197, 'Knocking on a thick wooden door'],
  ['soundeffect/foley/wooden-floorboard-creak.mp3', 337, 'Wooden floorboard creak'],
  ['soundeffect/foley/old-door-lock.mp3', 187, 'Old medieval door lock'],
  ['soundeffect/foley/door-key-lock.mp3', 2842, 'Door key in door lock'],
  ['soundeffect/foley/door-creak-wind.mp3', 1163, 'Door creak opened by the wind'],
  ['soundeffect/foley/clock-tick-tock.mp3', 1059, 'Tick tock clock close up'],
  ['soundeffect/foley/dog-howl-distant.mp3', 1729, 'Lone wolf howling (use low + far as village dog)'],
  ['soundeffect/foley/owl-shriek.mp3', 2479, 'Owl shriek'],
  ['soundeffect/foley/walking-on-stones.mp3', 1269, 'Walking on stones loop'],
  ['soundeffect/foley/footsteps-mud-puddle.mp3', 536, 'Footsteps in a muddy puddle'],

  ['soundeffect/human/slow-heartbeat.mp3', 494, 'Slow heartbeat'],
  ['soundeffect/human/fast-heartbeat.mp3', 493, 'Fast Heartbeat'],
  ['soundeffect/human/single-heartbeat.mp3', 490, 'Human single heart beat'],
  ['soundeffect/human/heartbeat-horror-transition.mp3', 491, 'Heartbeat horror cinematic transition'],
  ['soundeffect/human/strong-breathing.mp3', 2232, 'Strong breathing of a person'],
  ['soundeffect/human/creepy-heavy-breathing.mp3', 2240, 'Creepy demon heavy breathing'],
  ['soundeffect/human/creature-breath.mp3', 2234, 'Terrifying Creature Breath'],
  ['soundeffect/human/sleep-breathing.mp3', 1914, 'Sleep breathing'],
  ['soundeffect/human/whispers.mp3', 302, 'Male conspiracy voices whispers'],

  ['soundeffect/glitch/glitch-static.mp3', 1457, 'Glitch static'],
  ['soundeffect/glitch/creepy-radio.mp3', 2565, 'Bad and creepy radio transmission'],
  ['soundeffect/glitch/static-whoosh.mp3', 1454, 'Static whoosh'],
  ['soundeffect/glitch/signal-interference.mp3', 2548, 'Digital signal interference'],
  ['soundeffect/glitch/short-impact-static.mp3', 3131, 'Short impact static'],

  // Part 2
  ['soundeffect/foley/dogs-howling-chorus.mp3', 1776, 'Wolves pack howling (far + low = village dogs crying at night)'],
  ['soundeffect/foley/cassette-player.mp3', 2557, 'Cassette player working'],
  ['soundeffect/foley/crow-caw.mp3', 316, 'Crow shor crowing'],
  ['soundeffect/foley/raven-call.mp3', 62, 'Wild raven bird calling'],

  // Part 3
  ['soundeffect/foley/water-splash.mp3', 1311, 'Water splash'],
  ['soundeffect/foley/cave-drop-splash.mp3', 3179, 'Water drop splashes in cave'],
  ['soundeffect/foley/deep-water-bubbles.mp3', 1321, 'Deep water bubbles'],

  // Part 4
  ['soundeffect/human/monster-scream.mp3', 1963, 'Angry monster scream (low, under the jumpscare voice)'],
  ['soundeffect/human/creature-scream.mp3', 1958, 'Monsters scream'],

  // Story 2 (कठपुतली), Part 1
  ['soundeffect/foley/peacock-call.mp3', 1011, 'Peacock squeak (far + low = mor ki cheekh at night)'],
  ['soundeffect/foley/wood-hit.mp3', 2182, 'Wood hard hit'],
  ['soundeffect/foley/wood-dominoes.mp3', 3136, 'Wood plank dominoes fall (under the puppets\' mass crack)'],
  ['soundeffect/foley/creaky-wood.mp3', 3157, 'Creaky wooden scrap'],
  ['soundeffect/foley/slow-floorboard-creak.mp3', 178, 'Slow creaking floorboard'],
  ['soundeffect/foley/pigeons.mp3', 74, 'Pigeon coo ambiance sounds (haveli courtyard; normalised copy kept as pigeons.wav)'],
  ['sound/ambience/city-night.mp3', 2678, 'Urban city ambience at night (Jaipur parkota lane, low)'],

  // Story 2, Part 2
  ['sound/ambience/bazaar-crowd.mp3', 377, 'Shopping center crowd (Chandpole bazaar chatter)'],
  ['sound/ambience/road-traffic.mp3', 2463, 'Road traffic sound (bazaar lane, horns; normalised copy kept as road-traffic.wav)'],

  // Comedy Story 1 (डॉक्टर साहिबा का बर्थडे). "music:<id>" = Mixkit Stock Music (Free License).
  ['soundeffect/comedy/record-scratch.mp3', 702, 'Record player vinyl scratch'],
  ['soundeffect/comedy/rewind-scratch.mp3', 703, 'Vinyl forward and back fast scratch'],
  ['soundeffect/comedy/rimshot.mp3', 579, 'Drum joke accent'],
  ['soundeffect/comedy/bad-joke-drums.mp3', 2893, 'Bad joke drums'],
  ['soundeffect/comedy/splat.mp3', 2889, 'Funny cartoon fast splat'],
  ['soundeffect/comedy/splash.mp3', 2884, 'Funny cartoon splash'],
  ['soundeffect/comedy/boing.mp3', 2894, 'Boing hit sound'],
  ['soundeffect/comedy/whoosh-fast.mp3', 1490, 'Fast whoosh transition'],
  ['soundeffect/comedy/whoosh-pop.mp3', 3005, 'Explainer video pops whoosh light pop'],
  ['soundeffect/comedy/alarm-clock.mp3', 1003, 'Morning clock alarm'],
  ['soundeffect/comedy/school-bell.mp3', 580, 'School calling bell'],
  ['sound/ambience/children-school.mp3', 2254, 'Children voices in school'],
  ['soundeffect/comedy/cartoon-suspense.mp3', 676, 'Cartoon surprise suspense'],
  ['soundeffect/comedy/clarinet-suspense.mp3', 742, 'Cartoon clarinet suspense'],
  ['soundeffect/comedy/sad-trombone.mp3', 744, 'Trombone disappoint'],
  ['soundeffect/comedy/gasp.mp3', 967, 'Cartoon surprise gasp'],
  ['soundeffect/comedy/slap.mp3', 2151, 'Soft quick punch'],
  ['soundeffect/comedy/party-horn.mp3', 530, 'Happy party horn sound'],
  ['soundeffect/comedy/girls-cheer.mp3', 515, 'Girls crowd cheer, scream, and applause'],
  ['soundeffect/comedy/pop-click.mp3', 2364, 'Hard pop click'],
  ['soundeffect/comedy/robot.mp3', 3172, 'Cartoon robot sound'],
  ['soundeffect/comedy/sparkle.mp3', 3062, 'Magic wand sparkle'],
  ['soundeffect/comedy/spin-whistle.mp3', 2647, 'Spinning whistle toy'],
  ['soundeffect/comedy/falling-whistle.mp3', 395, 'Cartoon falling whistle'],
  ['soundeffect/comedy/positive.mp3', 2255, 'Cartoon positive sound'],
  ['soundeffect/comedy/panic-squeak.mp3', 1010, 'Cartoon panic squeak'],
  ['soundeffect/comedy/giggle.mp3', 743, 'Cartoon giggle'],
  ['sound/music/owies-ukulele.mp3', 'music:1072', 'Owies Ukulele'],
  ['sound/music/comical.mp3', 'music:2', 'Comical'],
  ['sound/music/kidding-around.mp3', 'music:9', 'Kidding Around'],
  ['sound/music/smile.mp3', 'music:1076', 'Smile'],

  // Story 5 (उतारा): real laughter and sobbing for "वो" (TTS read the giggles out as words). Slowed and
  // pitched down per line in the voiceover JSON ("sfx" + "af").
  ['soundeffect/human/female-laughter.mp3', 416, 'Female cheerful laughter'],
  ['soundeffect/human/woman-laughing-long.mp3', 410, 'Woman hilarious laughing'],
  ['soundeffect/human/sobbing-in-fear.mp3', 464, 'Creature sobbing in fear'],
  ['soundeffect/human/sad-crying.mp3', 465, 'Creature sad crying'],

  // Horror music pack (Nov 2026, user: "music is more important"). Mixkit Stock Music Free License.
  ['sound/music/piano-horror.mp3', 'music:671', 'Piano Horror (Francisco Alvear)'],
  ['sound/music/echoes-drone.mp3', 'music:188', 'Echoes (Andrew Ev)'],
  ['sound/music/feedback-dreams.mp3', 'music:588', 'Feedback Dreams (Eugenio Mininni)'],
  ['sound/music/tapis-score.mp3', 'music:615', 'Tapis (Eugenio Mininni)'],
  ['sound/music/selpan-drone.mp3', 'music:612', 'Selpan (Eugenio Mininni)'],
  ['sound/music/delirium-drone.mp3', 'music:605', 'Delirium (Eugenio Mininni)'],
  ['sound/music/fragments-of-bangkok.mp3', 'music:625', 'Fragments Of Bangkok (Eugenio Mininni)'],
  ['sound/music/xanthos-drone.mp3', 'music:633', 'Xanthos (Eugenio Mininni)'],
  ['sound/music/goats-eerie.mp3', 'music:564', 'Goats (Eugenio Mininni)'],
  ['sound/music/dark-shadows.mp3', 'music:64', 'Dark Shadows (Ahjay Stelino)'],

  // Horror SFX pack 2 (Nov 2026): creatures, breathing, forest night, storm, footsteps, ghost whooshes.
  ['sound/ambience/wolves-scary-forest.mp3', 2485, 'Wolves at scary forest'],
  ['sound/ambience/night-forest-insects.mp3', 2414, 'Night forest with insects'],
  ['sound/ambience/forest-at-night.mp3', 1224, 'Forest at night'],
  ['sound/ambience/wind-in-forest.mp3', 1237, 'Wind in the forest'],
  ['sound/ambience/quiet-forest.mp3', 1220, 'Quiet forest ambience'],
  ['sound/ambience/twilight-jungle.mp3', 2420, 'Twilight jungle'],
  ['sound/ambience/thunderstorm-forest.mp3', 2396, 'Thunderstorm in the forest'],
  ['sound/ambience/thunderstorm-rain-loop.mp3', 2402, 'Thunderstorm and rain loop'],
  ['sound/ambience/storm-wild-wind.mp3', 2407, 'Strong wild wind in a storm'],
  ['soundeffect/impacts/thunder-deep-rumble.mp3', 1296, 'Thunder deep rumble'],
  ['soundeffect/impacts/strong-close-thunder.mp3', 1300, 'Strong close thunder explosion'],
  ['soundeffect/impacts/distant-thunder.mp3', 1278, 'Distant thunder explosion'],
  ['soundeffect/human/werewolf-roar.mp3', 1730, 'Werewolf roar'],
  ['soundeffect/human/wolf-creature-howl-roar.mp3', 1777, 'Wolf creature howling roar'],
  ['soundeffect/human/hellhound-attack.mp3', 3015, 'Hellhound monster attack dog wolf creature'],
  ['soundeffect/human/hellhound-growl.mp3', 3014, 'Hellhound monster growl dog wolf creature'],
  ['soundeffect/human/dragon-growl.mp3', 309, 'Angry dragon growl'],
  ['soundeffect/human/zombie-monster-growl.mp3', 1973, 'Zombie monster growl'],
  ['soundeffect/human/gasping-zombie.mp3', 963, 'Gasping zombie'],
  ['soundeffect/human/creepy-little-creature.mp3', 2873, 'Creepy little creature'],
  ['soundeffect/human/loud-creature-breathing.mp3', 2231, 'Loud creature breathing'],
  ['soundeffect/human/deep-child-breathing.mp3', 2238, 'Deep child breathing and exhaling'],
  ['soundeffect/human/single-zombie-breath.mp3', 2233, 'Single zombie breath'],
  ['soundeffect/human/nasty-creature-roar.mp3', 2781, 'Nasty criature roar'],
  ['soundeffect/human/pain-scream.mp3', 2768, 'Human fighter pain scream'],
  ['soundeffect/human/male-sleep-breathe.mp3', 2236, 'Male sleep breathe'],
  ['soundeffect/foley/wolf-howling.mp3', 1775, 'Wolf howling'],
  ['soundeffect/foley/wolf-attack.mp3', 1773, 'Wolf attack'],
  ['soundeffect/foley/owl-in-forest.mp3', 2466, 'Owl in a forest'],
  ['soundeffect/foley/dry-leaves-rustling.mp3', 2430, 'Dry leaves rustling'],
  ['soundeffect/foley/walking-dry-leaves.mp3', 1222, 'Walking through dry forest leaves'],
  ['soundeffect/foley/footsteps-woods-loop.mp3', 533, 'Footsteps in woods loop'],
  ['soundeffect/foley/footsteps-deep-mud.mp3', 537, 'Footsteps in deep mud'],
  ['soundeffect/foley/footsteps-frozen-ground.mp3', 538, 'Footsteps on frozen ground'],
  ['soundeffect/foley/running-forest.mp3', 1236, 'Man running in the forest'],
  ['soundeffect/foley/monster-footstep.mp3', 1975, 'Monster footstep'],
  ['soundeffect/foley/giant-monster-footstep.mp3', 1974, 'Giant monster footstep'],
  ['soundeffect/foley/boot-stomp-mud.mp3', 3058, 'Boot stomp on mud surface'],
  ['soundeffect/glitch/broken-radio-signal.mp3', 2563, 'Broken radio frequency signal'],
  ['soundeffect/risers/ghostly-whoosh.mp3', 2623, 'Ghostly whoosh passing'],
  ['soundeffect/risers/storm-coming-whoosh.mp3', 2408, 'Storm coming whoosh'],
  ['soundeffect/risers/tunnel-reverb-woosh.mp3', 1486, 'Cinematic tunnel reverb woosh'],

  // Expanded Horror Ambience & Dark Drones pack (Nov 2026)
  ['sound/ambience/scary-woods-night.mp3', 2483, 'Scary woods at night'],
  ['sound/ambience/creepy-cavern-ambience.mp3', 2492, 'Creepy cavern ambience loop'],
  ['sound/ambience/damp-cavern-ambience.mp3', 2499, 'Damp cavern ambience'],
  ['sound/ambience/evil-storm-atmosphere.mp3', 2404, 'Evil storm atmosphere'],
  ['sound/ambience/purgatory-dark-moaning.mp3', 293, 'Purgatory dark moaning and pain'],
  ['sound/ambience/blizzard-cold-winds.mp3', 1153, 'Blizzard cold winds'],
  ['sound/ambience/desert-ambience.mp3', 2495, 'Desert ambience'],
  ['sound/ambience/wild-winds-echo.mp3', 1732, 'Wild winds echo'],
  ['sound/ambience/wind-cold-interior.mp3', 1172, 'Wind cold interior'],
  ['sound/ambience/abstract-wind-howl-interior.mp3', 1275, 'Abstract wind howl interior'],
  ['sound/ambience/wind-mountain-top.mp3', 1267, 'Wind in the top of the mountain'],
  ['sound/ambience/horror-wind-tunnel.mp3', 894, 'Horror sci-fi wind tunnel'],
  ['sound/ambience/nightfall-bell-dog.mp3', 620, 'Suburb nightfall church bell and dog barking'],
  ['sound/ambience/night-crickets-swamp.mp3', 1782, 'Night crickets near the swamp'],

  ['sound/drones/tactical-drone-ambience.mp3', 2744, 'Tactical drone ambience'],
  ['sound/drones/low-drone-engine-hum.mp3', 2745, 'Low drone engine hum'],
  ['sound/drones/large-drone-engine.mp3', 2741, 'Large drone engine'],
  ['sound/drones/dark-synth-oscillator.mp3', 646, 'Dark synth oscillator'],
  ['sound/drones/glitchy-scifi-bass-suspense.mp3', 686, 'Glitchy Sci Fi bass suspense'],
  ['sound/drones/dark-space-motion.mp3', 3026, 'Dark space motion'],
  ['sound/drones/deep-drums-suspense-swell.mp3', 682, 'Cinematic deep drums suspense swell'],
  ['sound/drones/horror-heartbeat-transition.mp3', 489, 'Cinematic horror heartbeat transition'],
  ['sound/drones/mystery-heartbeat-transition.mp3', 492, 'Cinematic mystery heartbeat transition'],
  ['sound/drones/terror-radio-frequency.mp3', 2566, 'Terror radio frequency'],
  ['sound/drones/cinematic-room-tone.mp3', 3080, 'Cinematic room tone'],
  ['sound/drones/dark-choir-transition.mp3', 664, 'Cinematic dark choir transition'],

  // Story 8 (नाख़ून मत काटना) Fire, Bones, Trailer Impacts & Dog Whimper pack (Dec 2026)
  ['soundeffect/foley/campfire-crackles.mp3', 1330, 'Campfire crackles'],
  ['soundeffect/foley/big-fire-flame-burning.mp3', 1331, 'Big fire flame burning'],
  ['soundeffect/foley/fire-match-lighting.mp3', 2590, 'Fire match lighting'],
  ['soundeffect/foley/papers-windstorm.mp3', 2653, 'Papers blowing in the windstorm'],
  ['soundeffect/foley/bone-breaking-echo.mp3', 2937, 'Bone breaking with echo'],
  ['soundeffect/foley/blood-gore-splash.mp3', 263, 'Gore video game blood splash'],
  ['soundeffect/foley/dog-whimper-sad.mp3', 468, 'Dog whimper really sad'],
  ['soundeffect/risers/fire-swoosh-burning.mp3', 1328, 'Fire swoosh burning'],
  ['soundeffect/risers/ghost-fire-swoosh.mp3', 1340, 'Ghost fire swoosh'],
  ['soundeffect/impacts/fire-explosion.mp3', 1343, 'Fire explosion'],
  ['soundeffect/impacts/suspense-cinematic-impact.mp3', 2917, 'Suspence cinematic impact'],
  ['soundeffect/impacts/epic-whoosh-impact.mp3', 2918, 'Epic movie trailer whoosh impact'],
  ['soundeffect/impacts/trailer-whoosh-hit.mp3', 2919, 'Movie trailer whoosh hit'],

  // Horror score expansion (Dec 2026, user: scary horror music so viewers feel fear)
  ['sound/music/fright-night.mp3', 'music:871', 'Fright Night'],
  ['sound/music/vertigo-thriller.mp3', 'music:597', 'Vertigo'],
  ['sound/music/torn-threads.mp3', 'music:73', 'Torn Threads'],
  ['sound/music/hanging-score.mp3', 'music:538', 'Nield Grohm Hanging 1'],
  ['sound/drones/horror-choir-transition.mp3', 660, 'Horror choir transition'],
  ['soundeffect/risers/thriller-impact-swell.mp3', 2914, 'Thriller movie impact swell'],
  ['soundeffect/foley/music-box-lullaby.mp3', 700, 'Baby toy music box lullaby'],
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const credits = ['# Asset credits', '', 'Source: Mixkit (https://mixkit.co) — Mixkit Sound Effects Free License / Stock Music Free License (ids "music:N"), commercial use allowed, attribution not required.', '', '| File | Mixkit ID | Original title |', '|---|---|---|'];
let ok = 0, fail = 0;

for (const [rel, id, title] of ASSETS) {
  const out = path.join(root, rel);
  credits.push(`| ${rel} | ${id} | ${title} |`);
  if (fs.existsSync(out) && fs.statSync(out).size > 1000) { ok++; continue; }
  const music = String(id).startsWith('music:') ? String(id).slice(6) : null;
  const url = music ? `https://assets.mixkit.co/music/${music}/${music}.mp3` : `https://assets.mixkit.co/active_storage/sfx/${id}/${id}-preview.mp3`;
  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (res.ok) {
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
      console.log(`ok    ${rel}`);
      ok++;
      break;
    }
    if (attempt === 4) { console.log(`FAIL  ${rel} (${res.status})`); fail++; }
    else await sleep(5000 * attempt);
  }
  await sleep(700);
}

const synthCredits = fs.readFileSync(path.join(root, 'tools', 'synth-credits.md'), 'utf8');
fs.writeFileSync(path.join(root, 'ASSET-CREDITS.md'), credits.join('\n') + '\n' + synthCredits);
console.log(`\n${ok} ok, ${fail} failed`);
