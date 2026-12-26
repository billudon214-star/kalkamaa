// SET - "Nain Singh Rawat": the Tibet kit (engine/kits/tibet) + story props driven by stage fx. Voice = master clock.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {TibetWorld, TibetProps} from '../../engine/kits/tibet/tibet';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'nain_singh/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, tod}) => (<><TibetWorld tod={tod} /><TibetProps fx={st.fx} f={f} /></>);
export const SetAfter: React.FC<P> = () => null;
