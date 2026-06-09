"use client";

import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
type MapboxMapProps = {
  onBuildingClick?: () => void; // オプショナルにしておくと安全です
};

// 2. 引数で onBuildingClick を受け取る
export default function MapboxMap({ onBuildingClick }: MapboxMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapRef.current) return;

    const token = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;

    if (!token) {
      console.error("Mapbox token is missing");
      return;
    }

    mapboxgl.accessToken = token;

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/light-v11",
      center: [140.8721, 38.2636],
      zoom: 16.5,
      pitch: 55,
      bearing: -25,
      antialias: true,
    });

    map.addControl(new mapboxgl.NavigationControl(), "top-right");

    map.on("load", () => {
      const layers = map.getStyle().layers;

      const labelLayerId = layers?.find(
        (layer) =>
          layer.type === "symbol" &&
          layer.layout &&
          layer.layout["text-field"]
      )?.id;

      // 既存のMapbox建物を3D表示するレイヤー
      map.addLayer(
        {
          id: "3d-buildings",
          source: "composite",
          "source-layer": "building",
          filter: ["==", "extrude", "true"],
          type: "fill-extrusion",
          minzoom: 15,
          paint: {
            "fill-extrusion-color": "#d1d5db",
            "fill-extrusion-height": [
              "interpolate",
              ["linear"],
              ["zoom"],
              15,
              0,
              15.05,
              ["get", "height"],
            ],
            "fill-extrusion-base": [
              "interpolate",
              ["linear"],
              ["zoom"],
              15,
              0,
              15.05,
              ["get", "min_height"],
            ],
            "fill-extrusion-opacity": 0.75,
          },
        },
        labelLayerId
      );

      // クリックされた建物を入れるための空GeoJSON
      const emptySelectedBuilding: GeoJSON.FeatureCollection = {
        type: "FeatureCollection",
        features: [],
      };

      // 選択中建物用のsource
      map.addSource("selected-building", {
        type: "geojson",
        data: emptySelectedBuilding,
      });

      // 選択中建物を黄色く重ねるレイヤー
      map.addLayer(
        {
          id: "selected-building-highlight",
          type: "fill-extrusion",
          source: "selected-building",
          paint: {
            "fill-extrusion-color": "#facc15",
            "fill-extrusion-height": ["get", "height"],
            "fill-extrusion-base": ["get", "base_height"],
            "fill-extrusion-opacity": 0.95,
          },
        },
        labelLayerId
      );

      // 選択中建物の外枠
      map.addLayer(
        {
          id: "selected-building-outline",
          type: "line",
          source: "selected-building",
          paint: {
            "line-color": "#fde047",
            "line-width": 6,
            "line-opacity": 1,
          },
        },
        labelLayerId
      );
function scalePolygonGeometry(
  geometry: GeoJSON.Geometry,
  scale = 1.01
): GeoJSON.Geometry {
  if (geometry.type !== "Polygon") {
    return geometry;
  }

  const coordinates = geometry.coordinates[0];

  const center = coordinates.reduce(
    (acc, coord) => {
      acc.lng += coord[0];
      acc.lat += coord[1];
      return acc;
    },
    { lng: 0, lat: 0 }
  );

  center.lng /= coordinates.length;
  center.lat /= coordinates.length;

  const scaledCoordinates = coordinates.map(([lng, lat]) => {
    return [
      center.lng + (lng - center.lng) * scale,
      center.lat + (lat - center.lat) * scale,
    ];
  });

  return {
    type: "Polygon",
    coordinates: [scaledCoordinates],
  };
}


      // 既存建物をクリックしたら、その建物だけ色を変える
      map.on("click", "3d-buildings", (e) => {
        const feature = e.features?.[0];

        // 3. onBuildingClick 関数を呼び出す
        onBuildingClick?.();

        if (!feature || !feature.geometry) return;

        const properties = feature.properties ?? {};

        const height =
          Number(properties.height) ||
          Number(properties.render_height) ||
          20;

        const baseHeight =
          Number(properties.min_height) ||
          Number(properties.base_height) ||
          Number(properties.render_min_height) ||
          0;

        const selectedBuilding: GeoJSON.FeatureCollection = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        id: "selected-building",
        name: properties.name ?? "選択中の建物",
        height: height + 1,
        base_height: baseHeight + 0.3,
      },
      geometry: scalePolygonGeometry(
        feature.geometry as GeoJSON.Geometry,
        1.015
      ),
    },
  ],
};

        const source = map.getSource(
          "selected-building"
        ) as mapboxgl.GeoJSONSource;

        source.setData(selectedBuilding as GeoJSON.FeatureCollection);

        console.log("クリックした建物の情報:", properties);
      });

      // クリックできることが分かるようにカーソルを変える
      map.on("mouseenter", "3d-buildings", () => {
        map.getCanvas().style.cursor = "pointer";
      });

      map.on("mouseleave", "3d-buildings", () => {
        map.getCanvas().style.cursor = "";
      });
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return <div ref={mapContainerRef} className="h-full w-full" />;
}