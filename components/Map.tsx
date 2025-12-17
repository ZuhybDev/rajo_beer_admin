"use client";

import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

export default function Map() {
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;

    mapRef.current = new mapboxgl.Map({
      container: containerRef.current,
      style: "mapbox://styles/mapbox/outdoors-v12", // not dark, not white
      center: [44.0527, 9.5801],
      zoom: 14,
    });

    mapRef.current.on("load", () => {
      const map = mapRef.current!;

      const img = new Image();
      img.src = "/crown.svg";
      img.onload = () => {
        if (!map.hasImage("crown")) {
          map.addImage("crown", img);
        }

        map.addSource("district-point", {
          type: "geojson",
          data: {
            type: "FeatureCollection",
            features: [
              {
                type: "Feature",
                geometry: {
                  type: "Point",
                  coordinates: [44.05270429704866, 9.580111467321796],
                },
                properties: {
                  name: "Maroodijeh",
                },
              },
            ],
          },
        });

        // 👑 Symbol layer
        map.addLayer({
          id: "district-crown",
          type: "symbol",
          source: "district-point",
          layout: {
            "icon-image": "crown",
            "icon-size": 0.07,
            "icon-allow-overlap": true,

            "text-field": ["get", "name"],
            "text-font": ["Open Sans Bold", "Arial Unicode MS Bold"],
            "text-offset": [0, 1.6],
            "text-anchor": "top",
            "text-size": 16,
          },
          paint: {
            "text-color": "#ffffff",
            "text-halo-color": "#000000",
            "text-halo-width": 2,
          },
        });
      };
    });

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[500px] rounded-xl overflow-hidden"
    />
  );
}
