/* =====================================================================
 *  flags.js — Taiwan Strait 2029 · Operation SEVERING TIDE
 *  NEUTRAL POSTURE: solid colour fills only. No national insignia.
 *  BLUE = #4A90D9 (US / Taiwan coalition)
 *  RED  = #D94A4A (PLA)
 * ===================================================================== */
import { FAC } from "./config.js";
const W = 230, H = 150;

const flags = {

  blue: (c) => {
    c.fillStyle = "#4A90D9";
    c.fillRect(0, 0, W, H);
    // subtle horizontal band to break the solid fill
    c.fillStyle = "rgba(255,255,255,0.10)";
    c.fillRect(0, H * 0.38, W, H * 0.24);
  },

  red: (c) => {
    c.fillStyle = "#D94A4A";
    c.fillRect(0, 0, W, H);
    // subtle horizontal band
    c.fillStyle = "rgba(0,0,0,0.10)";
    c.fillRect(0, H * 0.38, W, H * 0.24);
  },

};

const cache = {};
export function flagTexture(unit) {
  if (cache[unit.id]) return cache[unit.id];
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const c = cv.getContext("2d");
  const draw = flags[unit.flag] || flags[FAC[unit.faction]?.defaultFlag] || Object.values(flags)[0];
  draw(c);
  // left-edge shadow + border
  const sh = c.createLinearGradient(0, 0, W * 0.18, 0);
  sh.addColorStop(0, "rgba(0,0,0,0.26)");
  sh.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = sh; c.fillRect(0, 0, W * 0.18, H);
  c.strokeStyle = "rgba(0,0,0,0.45)"; c.lineWidth = 3;
  c.strokeRect(1.5, 1.5, W - 3, H - 3);
  const tex = new THREE.CanvasTexture(cv);
  tex.anisotropy = 4; tex.needsUpdate = true;
  cache[unit.id] = tex;
  return tex;
}
