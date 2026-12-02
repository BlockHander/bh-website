// Chapter 6: body structures and senses, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the lamp on, the heart mid-beat, the message on its way
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'plant': return "पानी: जड़ें → तना → पत्ते";
      case 'body': return `हृदय: प्रति मिनट ${M.perMinute(M.BEAT)} धड़कनें
फेफड़े: प्रति मिनट ${M.perMinute(M.BREATH)} साँसें`;
      case 'see': return M.lampOn(c) ? "दीपक जला: रोशनी सेब से टकराती है\nआँख उसे देखती है" : "दीपक बुझा: कोई रोशनी नहीं\nआँख को कुछ नहीं दिखता";
      case 'react': return M.STEP(c);
    }
    return '';
  },
});
