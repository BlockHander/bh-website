// Flat colours: every colour a figure names that isn't a shadeMat solid. Flat lines (lines(), dashes, ghost outlines),
// flat fills (MeshBasicMaterial regions, instanced dots), HTML labels and SVG charts take them by name from here, so a
// grey or a blue is the same in every chapter of every subject. The greys are the book's line tones (atlas.css --hi …
// --faint); the hues are PALETTE's own shades. tools/style-check.mjs fails the build on a colour typed anywhere else.
import { PALETTE } from './parts.js';

// a third hue in two places only: potential energy in the energy bars (physics 5 and 6), and a lit bulb's filament
// (set on import: a chapter must import this file before it uses shadeMat('amber') or shadeMat('glow'))
PALETTE.amber = ['#f3d68e', '#e4b552', '#bf9030'];
PALETTE.glow = ['#fff6d6', '#ffdc7a', '#f0b43c'];

// the real hues, for figures whose subject IS colour (colour wheels, mixing, schemes): the painter's twelve-hue wheel,
// red to red-violet round the circle; cyan and magenta (with the wheel's yellow) for the inks of print; and a screen's
// three lights, pure enough that added together they make white. PALETTE-style [top, light, dark] so
// shadeMat('orange') shades them as paper solids; red and blue are the book's own. Every other figure keeps one red
// and one blue. Written out so tools/style-check.mjs can read them; added to PALETTE on import.
export const HUES = {
  red: ['#f07a7e', '#e5484d', '#b8343a'],
  'red-orange': ['#ee8e71', '#e8643c', '#b74f2f'],
  orange: ['#f3aa6c', '#ef8a36', '#bd6d2b'],
  'yellow-orange': ['#f6c16e', '#f2aa38', '#bf862c'],
  yellow: ['#f5d96f', '#f1cb3a', '#bea02e'],
  'yellow-green': ['#bed17b', '#a6c04a', '#83983a'],
  green: ['#7ebc88', '#4ea35c', '#3e8149'],
  'blue-green': ['#66b5ae', '#2e9a90', '#247a72'],
  blue: ['#8fb0f0', '#5b86d6', '#3d63a8'],
  'blue-violet': ['#9394d5', '#6b6cc6', '#55559c'],
  violet: ['#aa87c8', '#8b5bb4', '#6e488e'],
  'red-violet': ['#d07bad', '#bf4a8e', '#973a70'],
  cyan: ['#6ec4e8', '#38aee0', '#2c89b1'],
  magenta: ['#e376b5', '#d8449a', '#ab367a'],
  'screen-red': ['#ff3a2a', '#ff3a2a', '#ff3a2a'],
  'screen-green': ['#2ee84a', '#2ee84a', '#2ee84a'],
  'screen-blue': ['#3a5cff', '#3a5cff', '#3a5cff'],
};
Object.assign(PALETTE, HUES);

export const COLOR = {
  ink: '#2c2c30',     // dark lines: walls, outlines that matter, dark text on a figure
  axis: '#6e6e74',    // axes and leader lines
  mid: '#8a8a8f',     // ordinary flat lines: ticks, traces, paths (lines()'s default)
  lo: '#b4b4b8',      // ghosts and faint outlines
  faint: '#d4d4d6',   // background structure
  grid: '#e4e4df',    // graph paper
  board: '#f7f7f4', paper: '#ffffff',
  // PALETTE's shades [top, light, dark], written out so tools/style-check.mjs can read them
  red: '#e5484d', redDark: '#b8343a', redLo: '#f07a7e',
  blue: '#3d63a8', blueMid: '#5b86d6', blueLo: '#8fb0f0',
  amber: '#e4b552', amberDark: '#bf9030',
};
