/**
 * Minimal DOM stub so canvas-texture modules (DecalTextures) load headless in Node.
 */
const ctxProto = {
  clearRect() {}, createRadialGradient() { return ctxProto; }, createLinearGradient() { return ctxProto; },
  addColorStop() {}, fillStyle: null, beginPath() {}, arc() {}, fill() {}, fillRect() {},
  save() {}, translate() {}, rotate() {}, rect() {}, restore() {}, strokeStyle: null,
  lineWidth: 0, lineCap: '', moveTo() {}, lineTo() {}, stroke() {}, ellipse() {},
  measureText: () => ({ width: 0 }),
};
globalThis.document = {
  createElement: () => ({
    width: 512, height: 512,
    getContext: () => ctxProto,
    addEventListener() {}, removeEventListener() {},
  }),
  body: { appendChild() {}, removeChild() {}, style: {} },
  documentElement: { style: {} },
  addEventListener() {}, removeEventListener() {},
};
globalThis.window = globalThis;
const _ls = {};
globalThis.localStorage = {
  getItem(k){ return _ls[k] === undefined ? null : _ls[k]; },
  setItem(k, v){ _ls[k] = String(v); },
  removeItem(k){ delete _ls[k]; },
  get length(){ return Object.keys(_ls).length; },
  key(i){ return Object.keys(_ls)[i] || null; },
  clear(){ Object.keys(_ls).forEach((k) => delete _ls[k]); },
};
