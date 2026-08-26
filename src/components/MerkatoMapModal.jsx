import React, { useEffect, useRef } from "react";
import { X, MapPin, Store, Navigation, Phone, Warehouse, Star } from "lucide-react";
import { motion } from "motion/react";
import L from "leaflet";

export default function MerkatoMapModal({ isOpen, onClose, stores, onSelectStoreTera }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !mapContainerRef.current) return;

    // Center of Addis Ababa Merkato
    const merkatoCenter = [9.0310, 38.7390];

    // Clean up existing map if any
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current, {
      center: merkatoCenter,
      zoom: 16,
      zoomControl: true
    });

    mapInstanceRef.current = map;

    // High quality OpenStreetMap / CartoDB Voyager tiles
    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> & OpenStreetMap',
      maxZoom: 19
    }).addTo(map);

    // Custom Ethiopian Pin Icon Generator
    const createCustomIcon = (districtTera) => {
      const colorMap = {
        "Sebategna": "#b45309",
        "Berbere Tera": "#c2410c",
        "Dubai Tera": "#1e3a8a",
        "Shema Tera": "#047857",
        "Military Tera": "#431407",
        "Bomb Tera": "#374151"
      };
      const bg = colorMap[districtTera] || "#b45309";

      return L.divIcon({
        className: "custom-leaflet-pin",
        html: `
          <div style="
            background: ${bg};
            width: 32px;
            height: 32px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
            border: 2px solid white;
          ">
            <span style="
              transform: rotate(45deg);
              color: white;
              font-weight: 900;
              font-size: 11px;
            ">M</span>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32]
      });
    };

    // Add Markers for each store
    stores.forEach((store) => {
      if (store.latitude && store.longitude) {
        const marker = L.marker([store.latitude, store.longitude], {
          icon: createCustomIcon(store.districtTera)
        }).addTo(map);

        const popupContent = document.createElement("div");
        popupContent.className = "space-y-2 text-stone-900";
        popupContent.innerHTML = `
          <div>
            <div style="font-size: 10px; font-weight: 800; color: #b45309; text-transform: uppercase;">
              ${store.districtTera} (Stall #${store.stallNumber})
            </div>
            <div style="font-size: 13px; font-weight: 800; font-family: serif; margin-top: 2px;">
              ${store.name}
            </div>
            <div style="font-size: 11px; color: #78716c; margin-top: 2px;">
              ${store.description ? store.description.slice(0, 80) + '...' : ''}
            </div>
          </div>
          <div style="font-size: 11px; font-weight: 600; color: #44403c; display: flex; align-items: center; gap: 4px;">
            📞 ${store.phone}
          </div>
          <button id="popup-btn-${store.id}" style="
            width: 100%;
            padding: 6px 10px;
            background: #78350f;
            color: white;
            border-radius: 8px;
            font-size: 11px;
            font-weight: 700;
            border: none;
            cursor: pointer;
            margin-top: 4px;
          ">
            Filter ${store.districtTera} Products
          </button>
        `;

        marker.bindPopup(popupContent);

        marker.on("popupopen", () => {
          const btn = document.getElementById(`popup-btn-${store.id}`);
          if (btn) {
            btn.onclick = () => {
              onSelectStoreTera(store.districtTera);
              onClose();
            };
          }
        });
      }
    });

    // Invalidate size on open to ensure full container render
    setTimeout(() => {
      map.invalidateSize();
    }, 250);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [isOpen, stores]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col h-[85vh]"
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200 bg-stone-50 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-900 font-serif">
                Addis Ababa Merkato — Interactive Stall Locator
              </h2>
              <p className="text-xs text-stone-500">
                Explore Sebategna, Dubai Tera, Bomb Tera, Shema Tera & Berbere Tera pins
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Map Canvas */}
        <div className="flex-1 relative w-full h-full">
          <div ref={mapContainerRef} className="w-full h-full min-h-[380px]" />

          {/* Map Overlay Quick Legend */}
          <div className="absolute top-3 right-3 z-[1000] bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-lg border border-stone-200 max-w-xs text-xs space-y-1.5 hidden sm:block">
            <div className="font-bold text-stone-900 flex items-center gap-1">
              <Store className="w-3.5 h-3.5 text-amber-700" />
              Merkato Sub-Districts (ተራዎች)
            </div>
            <div className="grid grid-cols-2 gap-1 text-[11px] text-stone-600">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-700" /> Sebategna
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-600" /> Berbere Tera
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-800" /> Dubai Tera
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-700" /> Shema Tera
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-950" /> Military Tera
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-stone-700" /> Bomb Tera
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
