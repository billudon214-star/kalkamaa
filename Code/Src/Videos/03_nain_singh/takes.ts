// CAMERA - "Nain Singh Rawat": one continuous take per location; push-ins on reveal words, travel instead of cutting.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {ICONS, SIGN, EASEL, UK, HERO, KM_CARD, MAP, SLIDE, LHASA, SUB_BADGE} from '../../engine/kits/tibet/tibetData';

export const PROPS: Props = {
  icons: [[ICONS[2][0], 2.38, ICONS[0][2]], [0.98, 0.72, 0.05]],
  sign: [SIGN, [1.18, 0.6, 0.04]],
  easel: [[EASEL[0], EASEL[1], EASEL[2]], [0.66, 0.5, 0.03]],
  eye: [[UK[0] + 0.62, 2.2, UK[2]], [0.33, 0.33, 0.03]],
  mala108: [[170, 2.3, 0], [0.66, 0.66, 0.02]],
  mala100: [[170, 0.98, 0], [0.72, 0.72, 0.02]],
  malas: [[170, 1.64, 0], [0.7, 1.34, 0.02]],
  feet: [[17.72, 0.38, 1.5], [0.4, 0.4, 0.1]],
  feetOn: [[18.22, 0.38, 1.5], [0.4, 0.4, 0.1]],
  slide: [[SLIDE[0] + 0.1, SLIDE[1] - 0.05, 0], [0.62, 0.85, 0.02]],
  wheel: [[HERO[0] - 0.06, HERO[1] + 0.05, HERO[2]], [0.46, 0.66, 0.1]],
  wheelOpen: [[HERO[0], HERO[1] + 0.72, HERO[2]], [0.6, 0.98, 0.1]],
  compass: [[HERO[0], HERO[1] + 1.32, HERO[2]], [0.32, 0.32, 0.05]],
  km: [[KM_CARD[0], KM_CARD[1], KM_CARD[2]], [0.75, 0.38, 0.02]],
  map: [[MAP[0], MAP[1], 0], [1.16, 1.46, 0.03]],
  lhasaPin: [[MAP[0], MAP[1] + 0.25, 0], [0.75, 0.95, 0.03]],
  monastery: [[LHASA[0], 4.0, -5.9], [6.0, 3.8, 0.05]],
  gate: [[0, 1.75, -0.28], [2.2, 1.6, 0.03]],
  sub: [SUB_BADGE, [0.58, 0.19, 0.02]],
};
const t = T;
export const TAKES: Take[] = [
  {name: 'hook', why: 'small silhouette against the pass -> pull in as the crossed-out icons pop -> push to him holding the glowing mala -> open onto the peaks', keys: [
    K(R.hook, ['nain_singh'], 'WS', -6, 3, 42, {push: 1.08}),
    K(t('hook', 'GPS'), ['nain_singh', 'prop:icons'], 'MS', 0, 3, 40, {move: 'dolly', lead: 0.3, dur: 0.6, push: 1.05}),
    K(t('mala', 'ek'), 'nain_singh', 'MS', 8, 2, 38, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.04}),
    K(t('mala', 'apni'), 'arms:nain_singh', 'MCU', -8, 2, 36, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.04}),
    K(t('mala', 'duniya'), 'nain_singh', 'WS', 14, 1, 44, {move: 'arc', lead: 0.1, dur: 1.2, push: 1.04})]},
  {name: 'stake', why: 'cut: the warning board -> pull back to guards crossing spears -> punch in on the death penalty', keys: [
    K(R.stake, 'prop:sign', 'MS', 0, -2, 38, {push: 1.06}),
    K(t('stake', 'bahar'), ['tibet_guard1', 'tibet_guard2', 'prop:sign'], 'MS', -6, 2, 40, {move: 'pullpush', bump: 0.1, lead: 0.2, dur: 0.8, push: 1.03}),
    K(t('stake', 'maut'), 'prop:sign', 'MCU', 4, -3, 36, {move: 'dolly', lead: 0.12, dur: 0.4, push: 1.04})]},
  {name: 'survey', why: 'cut: 1865 survey tent - officer and the blank map -> push into the ? -> his head shakes', keys: [
    K(R.survey, ['british_officer', 'prop:easel'], 'MS', 8, 8, 38, {push: 1.04}),
    K(t('survey', 'map'), 'prop:easel', 'MCU', -6, 4, 36, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.04}),
    K(t('survey', 'par'), 'british_officer', 'MCU', 6, 4, 36, {move: 'arc', lead: 0.15, dur: 0.7, push: 1.05})]},
  {name: 'tab', why: 'cut: Uttarakhand hillside - he walks in, spins into the monk disguise, calm smirk; spies eye pops', keys: [
    K(R.tab, 'nain_traveler', 'FS', 10, 6, 40, {push: 1.04, track: 14}),
    K(t('tab', 'Nain'), 'nain_traveler', 'MCU', 2, 3, 36, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.03}),
    K(t('tab', 'Buddhist'), 'nain_singh', 'MS', -6, 4, 38, {move: 'arc', lead: 0.1, dur: 0.6, push: 1.03}),
    K(t('jugaad', 'jugaad'), 'nain_singh', 'MCU', 6, 2, 36, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.05}),
    K(t('jugaad', 'spies'), ['nain_singh', 'prop:eye'], 'MS', 0, 3, 38, {move: 'pullpush', bump: 0.1, lead: 0.2, dur: 0.6, push: 1.03})]},
  {name: 'beads', why: 'cut: hero comparison - 108 aam mala -> pull to both -> push into the secret 100', keys: [
    K(R.beads, 'prop:mala108', 'MCU', 0, 0, 34, {push: 1.04, sy: -0.06}),
    K(t('beads', 'par'), 'prop:malas', 'MS', 0, 0, 34, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.02, sy: 0.06}),
    K(t('beads', 'sirf'), 'prop:mala100', 'MCU', 0, 0, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05, sy: 0.05})]},
  {name: 'steps', why: 'cut: low tracking on his feet stepping evenly, the step counter runs to 100', keys: [
    K(R.steps, 'prop:feet', 'MS', -8, 3, 36, {push: 1.02}),
    K(R.steps + 0.15, 'prop:feetOn', 'MS', -8, 3, 36, {move: 'dolly', lead: 0, dur: 2.2, push: 1.02})]},
  {name: 'slide', why: 'insert: the finger slides exactly one bead', keys: [
    K(t('steps', 'woh'), 'prop:slide', 'MCU', 0, 0, 34, {push: 1.06})]},
  {name: 'wheel', why: 'cut: hero prayer wheel -> push in as the lid lifts: compass settles North, diary unrolls', keys: [
    K(R.wheel, 'prop:wheel', 'MS', -10, 4, 34, {push: 1.08, sy: 0.08}),
    K(t('secret', 'andar'), 'prop:wheelOpen', 'MS', 4, 4, 34, {move: 'arc', lead: 0.15, dur: 0.8, push: 1.04, sy: 0.05}),
    K(t('secret', 'secret'), 'prop:wheelOpen', 'MCU', -4, 3, 34, {move: 'dolly', lead: 0.2, dur: 0.5, push: 1.03, sy: 0.02})]},
  {name: 'shak', why: 'cut: the guards eye him; he strolls past, spinning the wheel', keys: [
    K(R.shak, ['nain_singh', 'prop:gate'], 'MS', 0, 6, 42, {push: 1.04, track: 16})]},
  {name: 'journey', why: 'cut: high sweeping view over the trail, 1,900 KM card', keys: [
    K(R.journey, 'nain_singh', 'WS', -20, 24, 44, {push: 1.06, track: 16}),
    K(t('journey', '1900'), ['nain_singh', 'prop:km'], 'MS', -4, 10, 40, {move: 'arc', lead: 0.15, dur: 0.8, push: 1.04, track: 16})]},
  {name: 'pehla', why: 'cut: the parchment map - the red dotted route draws itself to Lhasa', keys: [
    K(R.pehla, 'prop:map', 'MS', -6, 0, 34, {push: 1.08})]},
  {name: 'lhasa', why: 'cut: golden roofs of Lhasa rise in the sunset -> tilt down to him', keys: [
    K(R.lhasa, 'prop:monastery', 'MS', -10, -4, 46, {push: 1.04}),
    K(t('lhasa', 'Lhasa'), 'nain_singh', 'FS', 6, -2, 44, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.04})]},
  {name: 'gmaps', why: 'cut: parchment morphs into the GPS view, the map pin lands on Lhasa', keys: [
    K(R.gmaps, 'prop:map', 'MS', 0, 0, 34, {push: 1.03}),
    K(t('gmaps', 'jis'), 'prop:lhasaPin', 'MCU', 0, 0, 34, {move: 'dolly', lead: 0.2, dur: 0.9, push: 1.05})]},
  {name: 'naksha', why: 'cut: golden ridge - he holds up the mala; gentle pull-back to the snowy horizon, subscribe badge', keys: [
    K(R.naksha, 'nain_singh', 'MCU', -8, 2, 36, {push: 1.04}),
    K(t('naksha', 'mala'), 'arms:nain_singh', 'MCU', 4, 2, 36, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.03}),
    K(t('cta', 'aisi'), ['nain_singh', 'prop:sub'], 'MS', 0, 1, 42, {move: 'pullpush', bump: 0.05, lead: 0.1, dur: 1.4, push: 1.04})]},
];
export const KICKS: Kick[] = [{t: T('stake', 'maut'), a: 1, z: 0.02}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
