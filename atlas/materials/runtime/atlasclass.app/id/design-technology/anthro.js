// Design Technology's body proportions, shared by the figures (../dt.js draws people with them) and the models (which
// quote the dimensions they give): segment lengths as fractions of stature H, Drillis and Contini's proportions, the
// ones the anthropometry texts draw. Standing, the hip joint is at 0.530 H, the shoulder 0.818 H, the head's centre
// about 0.936 H (eye height). No three.js here, so node can read it.
export const BODY = { ankle: 0.039, shank: 0.246, thigh: 0.245, trunk: 0.288, neck: 0.118, head: 0.062, upper: 0.186, fore: 0.146, hand: 0.108, foot: 0.152 };
// standing upright, the hip's height above the floor (units of H)
export const HIP_STAND = BODY.ankle + BODY.shank + BODY.thigh;
