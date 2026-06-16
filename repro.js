// Tier 1 — deterministic transform repro (no app needed).
// Run: EXPO_PUBLIC_USE_RN_FETCH=1 node repro.js
const { transformSync } = require('@babel/core');
const code = "const x = process.env.EXPO_PUBLIC_USE_RN_FETCH;";
const base = { name: 'metro', bundler: 'metro', platform: 'ios', engine: 'hermes',
  isDev: false, isServer: false, projectRoot: process.cwd(), isHMREnabled: false };
for (const isNodeModule of [false, true]) {
  const out = transformSync(code, {
    filename: isNodeModule ? '/proj/node_modules/expo/src/winter/runtime.native.ts' : '/proj/src/app.ts',
    presets: ['babel-preset-expo'], caller: { ...base, isNodeModule },
    configFile: false, babelrc: false,
  }).code;
  console.log(`isNodeModule=${isNodeModule} →`, out);
}
