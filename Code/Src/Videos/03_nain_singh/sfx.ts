// SOUND EFFECTS - sparse, every cue starts on the frame its action appears (stage.ts / camera cuts). Whooshes 0.12 s before a cut.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {footfall} from './stage';
const r = (n: number) => Math.round(n * 30) / 30;
export const SFX: Sfx[] = [
  cue(r(T('hook', 'GPS')), 'pop', 'crossed-out GPS icon pops in', 0.28),
  cue(r(T('hook', 'camera')), 'pop', 'crossed-out camera icon pops in', 0.28),
  cue(r(T('hook', 'pakde')), 'click', 'alert eye icon pops in', 0.28),
  cue(r(T('mala', 'sirf')), 'chime_up', 'the raised mala starts to glow', 0.24),
  cue(r(R.stake - 0.12), 'whoosh', 'cut to the border gate', 0.25),
  cue(r(T('stake', 'entry')) + 0.1, 'thud', 'guards cross their spears', 0.28),
  cue(r(T('stake', 'maut')), 'stamp', 'red X seal hits the warning board', 0.3),
  cue(r(T('survey', 'map')), 'paper', 'camera lands on the blank parchment map', 0.26),
  cue(r(T('tab', 'bhikshu') - 0.17), 'swish', 'he spins into the monk disguise', 0.28),
  cue(r(T('jugaad', 'spies')), 'pop', 'spy eye icon pops in', 0.25),
  cue(r(R.beads - 0.12), 'whoosh', 'cut to the mala comparison', 0.24),
  cue(r(T('beads', '100')), 'ding', 'secret 100 mala lights up', 0.26),
  cue(footfall(2), 'tick', 'footfall: step counter clicks to 97', 0.24),
  cue(footfall(5), 'tick', 'footfall: step counter reaches 100', 0.28),
  cue(r(T('steps', 'khiskate')), 'click', 'the finger slides one bead', 0.3),
  cue(r(T('secret', 'andar')), 'slide', 'the brass lid unscrews and lifts', 0.28),
  cue(r(T('secret', 'compass')), 'chime_up', 'compass needle settles', 0.24),
  cue(r(T('secret', 'secret')), 'paper', 'secret diary unrolls', 0.3),
  cue(r(T('journey', '1900')), 'pop', '1,900 KM card pops', 0.3),
  cue(r(T('pehla', 'ka')), 'paper', 'the route draws across the parchment', 0.24),
  cue(r(R.lhasa - 0.12), 'whoosh', 'cut to Lhasa', 0.24),
  cue(r(T('lhasa', 'Lhasa')), 'ding', 'golden Lhasa, mala raised', 0.26),
  cue(r(T('gmaps', 'jis')) + 0.3, 'pop', 'map pin lands on Lhasa', 0.3),
  cue(r(R.naksha - 0.12), 'whoosh', 'cut to the golden ridge', 0.24),
  cue(r(T('cta', 'liye')), 'pop', 'subscribe badge pops in', 0.28),
  cue(r(T('cta', 'karo')), 'click', 'subscribe badge gets pressed', 0.28),
];
