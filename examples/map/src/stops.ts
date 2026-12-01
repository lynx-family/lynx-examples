// Copyright 2026 The Lynx Authors. All rights reserved.
// Licensed under the Apache License Version 2.0 that can be found in the
// LICENSE file in the root directory of this source tree.

import coitTower from "./photos/coit-tower.jpg?inline";
import ferryBuilding from "./photos/ferry-building.jpg?inline";
import oraclePark from "./photos/oracle-park.jpg?inline";
import pier14 from "./photos/pier-14.jpg?inline";
import pier39 from "./photos/pier-39.jpg?inline";

export const overview = {
  name: "Pier 39 to Oracle Park",
  description: "Follow the bay from the sea lion docks to the ballpark at McCovey Cove.",
  photo: pier14,
  coordinate: { latitude: 37.7951, longitude: -122.3998 },
};

export const stops = [
  {
    name: "Pier 39",
    description: "Sea lions haul out on the floating docks just off the west side of the pier.",
    photo: pier39,
    coordinate: { latitude: 37.8101, longitude: -122.4105 },
  },
  {
    name: "Coit Tower",
    description: "This white tower rises above the trees and hillside houses of Telegraph Hill.",
    photo: coitTower,
    coordinate: { latitude: 37.8024, longitude: -122.4058 },
  },
  {
    name: "Ferry Building",
    description: "The clock tower marks the ferry landing and the foot of Market Street.",
    photo: ferryBuilding,
    coordinate: { latitude: 37.7955, longitude: -122.3937 },
    anchorX: 0.88,
  },
  {
    name: "Pier 14",
    description: "Walk out over the water and look back at the lights of the city skyline.",
    photo: pier14,
    coordinate: { latitude: 37.7925, longitude: -122.3903 },
    anchorX: 0.12,
  },
  {
    name: "Oracle Park",
    description: "The ballpark sits beside McCovey Cove, just beyond the right-field wall.",
    photo: oraclePark,
    coordinate: { latitude: 37.7786, longitude: -122.3894 },
  },
];
