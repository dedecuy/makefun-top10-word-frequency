// Entrypoint shim: the solver lives in main.mjs, because Node's TypeScript
// type-stripping startup is measurably faster for this tiny file than for
// the full solver (about 10 ms of CPU on the practice example).
import './main.mjs';
