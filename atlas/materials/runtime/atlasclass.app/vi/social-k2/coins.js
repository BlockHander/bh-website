// US coins at their real proportions (US Mint specifications: diameter and thickness in millimetres) and values in
// cents. Pure data: the kit draws them (k2.js), the time and money chapter quotes them (timek2/model.js).
export const COINS = {
  penny: { cents: 1, d: 19.05, t: 1.52, pal: 'dark' },
  nickel: { cents: 5, d: 21.21, t: 1.95, pal: 'base' },
  dime: { cents: 10, d: 17.91, t: 1.35, pal: 'base' },
  quarter: { cents: 25, d: 24.26, t: 1.75, pal: 'base' },
};
