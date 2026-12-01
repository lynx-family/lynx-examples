# Native map

Explore five stops along San Francisco Bay. Each marker shows a photograph and the name of the place. Tap a marker to center the map and read about the stop, use **Next stop** to follow the waterfront, or choose **All stops** to return to the overview.

The example inlines the photographs into the native bundle so the marker images travel with it.

From the repository root, run:

```sh
pnpm install
pnpm --filter @lynx-example/map dev
```

Scan the QR code with a Lynx Explorer build that includes the native map provider for iOS, Android, or HarmonyOS. The Android host supplies its own Google Maps SDK key.

## Photographs

These photographs were cropped and resized for the map.

- [Pier 39](https://commons.wikimedia.org/wiki/File:Sea_lions_on_pier_39_4.jpg) by Two+two=4 (public domain).
- [Coit Tower](https://commons.wikimedia.org/wiki/File:Coit_Tower_in_San_Francisco,_California.jpg) by Sasha • Stories ([CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)).
- [Ferry Building](https://commons.wikimedia.org/wiki/File:Ferry_Building_-_San_Francisco,_CA_-_DSC06572.jpg) by Daderot ([CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)).
- [Pier 14](https://commons.wikimedia.org/wiki/File:San_Francisco_as_seen_from_Pier_14_%28Unsplash%29.jpg) by Jan Senderek ([CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)).
- [Oracle Park](https://commons.wikimedia.org/wiki/File:San_Francisco_Giants_game_%28Unsplash%29.jpg) by Adrian Bonifacio ([CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)).
