# `EXPO_PUBLIC_USE_RN_FETCH` opt-out is inert in production builds

Unmodified `create-expo-app --template blank` (Expo SDK 56) demonstrating that the
documented `expo/fetch` opt-out `EXPO_PUBLIC_USE_RN_FETCH` has **no effect** on a
production bundle. See the linked issue for full root cause.

## Tier 1 — deterministic transform (seconds, no native build)
```bash
npm i           # or yarn
EXPO_PUBLIC_USE_RN_FETCH=1 node repro.js
# isNodeModule=false → const x = "1";
# isNodeModule=true  → const x = process.env.EXPO_PUBLIC_USE_RN_FETCH;   // never inlined
```

## Tier 2 — production bundle
```bash
EXPO_PUBLIC_USE_RN_FETCH=1 npx expo export:embed --platform android --dev false \
  --reset-cache --entry-file index.js --bundle-output /tmp/r-on.js
npx expo export:embed --platform android --dev false \
  --reset-cache --entry-file index.js --bundle-output /tmp/r-off.js

grep -c 'expo/fetch expected' /tmp/r-on.js   # => 1 (native-fetch install branch present despite the flag)
grep -c 'expo/fetch expected' /tmp/r-off.js  # => 1
cmp /tmp/r-on.js /tmp/r-off.js               # identical: the flag changes nothing
```
