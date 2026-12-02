// AP World History's maps: the same kit (maps.js) over its own map data (geo-world.js, tools/geo.mjs), whose maps share some names
// with US history's (atlantic, europe, world) but not their tiles
import { MAPS } from './geo-world.js';
import { hexMap as draw } from './maps.js';
export * from './maps.js';
export const hexMap = (parent, key, opts) => draw(parent, MAPS[key], opts);
