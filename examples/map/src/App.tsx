// Copyright 2026 The Lynx Authors. All rights reserved.
// Licensed under the Apache License Version 2.0 that can be found in the
// LICENSE file in the root directory of this source tree.

import { useEffect, useRef, useState } from "@lynx-js/react";
import type { NodesRef } from "@lynx-js/types";

import "./App.css";
import { overview, stops } from "./stops.js";

function PhotoMarker({ stop, selected, onSelect }: {
  stop: (typeof stops)[number];
  selected: boolean;
  onSelect: () => void;
}) {
  const marker = useRef<NodesRef>(null);
  const [photoLoaded, setPhotoLoaded] = useState(false);
  // Providers that draw bitmap markers need a new snapshot after their content changes.
  useEffect(() => {
    if (photoLoaded) {
      marker.current?.invoke({ method: "refreshMarker" }).exec();
    }
  }, [photoLoaded, selected]);

  // Offset the labels for nearby stops while keeping their tips on the coordinates.
  const anchorX = stop.anchorX ?? 0.5;
  return (
    <map-marker
      ref={marker}
      className="marker"
      position={stop.coordinate}
      anchor={[anchorX, 1]}
      bindclickmarker={onSelect}
    >
      <view className="pin-tip" style={{ left: `${anchorX * 100}%` }} />
      <view className={selected ? "pin selected" : "pin"}>
        <image className="pin-photo" src={stop.photo} mode="aspectFill" bindload={() => setPhotoLoaded(true)} />
        <text className={selected ? "pin-name light" : "pin-name"}>{stop.name}</text>
      </view>
    </map-marker>
  );
}

export function App() {
  const [selected, setSelected] = useState<number | null>(null);
  const place = selected === null ? overview : stops[selected];

  return (
    <view className="page">
      <view className="heading">
        <text className="title">San Francisco waterfront</text>
        <text className="hint">Tap a photo pin to explore one of the five stops.</text>
      </view>
      <map className="map" center={place.coordinate} scale={selected === null ? 13.4 : 15}>
        {stops.map((stop, index) => (
          <PhotoMarker
            key={stop.name}
            stop={stop}
            selected={selected === index}
            onSelect={() => setSelected(index)}
          />
        ))}
      </map>
      <view className="detail">
        <image className="detail-photo" src={place.photo} mode="aspectFill" />
        <view className="detail-copy">
          <text className="place-name">{place.name}</text>
          <text className="description">{place.description}</text>
          <view className="actions">
            {selected !== null && (
              <view className="button" bindtap={() => setSelected(null)}>
                <text className="button-label">All stops</text>
              </view>
            )}
            <view
              className="button primary"
              bindtap={() => setSelected(selected === null ? 0 : (selected + 1) % stops.length)}
            >
              <text className="button-label light">{selected === null ? "Start at Pier 39" : "Next stop"} →</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  );
}
