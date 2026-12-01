import type { BaseEvent, StandardProps } from "@lynx-js/types";

type Coordinate = { latitude: number; longitude: number };

// Remove these declarations when the workspace uses the map typings from 4.6.
declare module "@lynx-js/types" {
  interface IntrinsicElements {
    map: StandardProps & { center?: Coordinate; scale?: number };
    "map-marker": StandardProps & {
      position?: Coordinate;
      anchor?: [number, number];
      bindclickmarker?: (event: BaseEvent<"clickmarker">) => void;
    };
  }
}
