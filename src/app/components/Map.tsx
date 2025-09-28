"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { places } from "../../../database/places";
import { Roboto } from "next/font/google";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef, useState } from "react";

const roboto = Roboto({
  subsets: ["latin"],
  display: "swap",
});

export default function MapComponent({ placesindx, setplaces }) {
  const markerRefs = useRef([]);
  const [currentPosition, setCurrentPosition] = useState([23.40, 85.32]);

  // Custom icon for place markers
  const createIcon = (img, idx) =>
    L.divIcon({
      className: "custom-marker",
      html: `
        <div class="flex flex-col items-center text-center">
          <div class="w-10 h-10 rounded-full overflow-hidden shadow-lg border-2 ${
            idx === placesindx
              ? "outline-blue-500 outline-4"
              : "border-white border-2"
          }">
            <img src="${img}" alt="marker" class="w-full h-full object-cover" />
          </div>
          <div 
            class="w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[7px] border-t-blue-800 mt-1">
          </div>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -40],
    });

  // Icon for current location
  const CurrentIcon = L.divIcon({
    className: "custom-marker",
    html: `<div class="h-10 w-10 rounded-full bg-blue-500 border-2 border-white"></div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  });

  // Fly map to selected marker
  function MapUpdater({ position }) {
    const map = useMap();
    useEffect(() => {
      if (position) {
        map.flyTo(position, 12, { duration: 0.5 });
      }
    }, [position, map]);
    return null;
  }

  // Auto-open popup for selected marker
  useEffect(() => {
    const selectedMarker = markerRefs.current[placesindx];
    if (selectedMarker) {
      selectedMarker.openPopup();
    }
  }, [placesindx]);

  return (
    <div className="h-screen w-full flex items-center justify-center">
      <div className="h-[95vh] rounded-2xl px-2 overflow-hidden w-full">
        <MapContainer
          center={[23.37, 85.32]}
          zoom={12}
          scrollWheelZoom={true}
          style={{ height: "100%", width: "100%" }}
        >
          <MapUpdater position={places[placesindx].coords} />

          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Current location marker */}
          {currentPosition && (
            <Marker position={currentPosition} icon={CurrentIcon}>
              <Popup>
                <div className="text-center">
                  <p className="font-semibold">📍 You are here</p>
                </div>
              </Popup>
            </Marker>
          )}

          {/* Place markers */}
          {places.map((place, idx) => (
            <Marker
              key={idx}
              position={place.coords}
              ref={(ref) => (markerRefs.current[idx] = ref)}
              icon={createIcon(place.img, idx)}
              eventHandlers={{
                click: () => setplaces(idx),
              }}
            >
              <Popup autoPan={true}>
                <div className="flex h-24 w-64 gap-2 text-left">
                  <img
                    src={place.img}
                    alt={place.name}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex flex-col g-ap-3 justify-center">
                    <p className={`${roboto.className} font-bold  text-amber-700`}>
                      {place.name} 🚩
                    <p className=" font-medium text-xs text-gray-500  line-clamp-3">
                      {place.desc}
                    </p>
                    </p>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
