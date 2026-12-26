// SOLIDS for the checkers - Tibet Survey kit. No gate waivers.
import {tibetSolids} from '../../engine/kits/tibet/tibetData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = tibetSolids();
export const LOGIC_SOLIDS: Box[] = tibetSolids().filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
