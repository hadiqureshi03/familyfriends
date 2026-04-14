"use client";

import { use, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import breeds from "@/data/breeds.json";

const PILL_COLORS = [
  { bg: "#C5DDEF", text: "#3B7BA8" },
  { bg: "#EFC5CE", text: "#A83B52" },
  { bg: "#C5EFD0", text: "#2D8A4E" },
  { bg: "#EFEDBA", text: "#8A7F2D" },
  { bg: "#E0C5EF", text: "#6B3BA8" },
];

export default function BreedPage({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const [isFav, setIsFav] = useState(false);
  const [activeNav, setActiveNav] = useState("home");

  const breed = breeds.find((b) => b.id === id);
  if (!breed) return <div>Ikke fundet</div>;

  const temperaments = breed.temperament.split(", ");

  return (
    <div className="min-h-screen bg-[#e0e0e0] flex justify-center">
      <div suppressHydrationWarning className="w-full max-w-[390px] min-h-screen bg-white flex flex-col shadow-2xl">

        {/* Header */}
        <header className="flex items-center justify-between px-6 pt-10 pb-4 flex-shrink-0">
          <h1 className="text-[20px] font-extrabold text-[#1a1a1a] tracking-tight" style={{ marginTop: "30px", marginLeft: "25px" }}>
            FamilyFriends
          </h1>
          <button aria-label="Notifications" style={{ marginTop: "30px", marginRight: "25px" }}>
            <img src="/bellring.png" alt="Notifications" width={24} height={24} />
          </button>
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto no-scrollbar">
          <div style={{ padding: "16px 16px 40px" }}>

            {/* Hero image */}
            <div style={{ position: "relative", width: "100%", height: "320px", borderRadius: "24px", overflow: "hidden" }}>
              <Image
                src={breed.image.url}
                alt={breed.name}
                fill
                className="object-cover"
                sizes="(max-width: 390px) 100vw, 390px"
                loading="eager"
              />

              {/* Back button */}
              <button
                onClick={() => router.back()}
                style={{
                  position: "absolute", top: "16px", left: "16px",
                  width: "36px", height: "36px", borderRadius: "50%",
                  background: "rgba(255,255,255,0.85)", border: "none",
                  cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"/>
                </svg>
              </button>

              {/* Star button */}
              <button
                onClick={() => setIsFav(!isFav)}
                style={{
                  position: "absolute", top: "16px", right: "16px",
                  width: "36px", height: "36px", borderRadius: "50%",
                  background: "rgba(255,255,255,0.85)", border: "none",
                  cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24"
                  fill={isFav ? "#E8907C" : "none"}
                  stroke={isFav ? "#E8907C" : "#888"}
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              </button>

              {/* Name pill on image */}
              <div style={{
                position: "absolute", bottom: "16px", left: "16px",
                background: "rgba(255,255,255,0.55)", backdropFilter: "blur(6px)",
                borderRadius: "20px", padding: "6px 16px",
                fontSize: "14px", fontWeight: "600", color: "#1a1a1a",
              }}>
                {breed.name}
              </div>
            </div>

            {/* Breed name */}
            <h2 style={{ fontSize: "28px", fontWeight: "800", color: "#1a1a1a", marginTop: "20px", marginLeft: "4px" }}>
              {breed.name}
            </h2>

            {/* Temperament pills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "14px", marginLeft: "4px" }}>
              {temperaments.map((t, i) => (
                <span
                  key={t}
                  style={{
                    background: PILL_COLORS[i % PILL_COLORS.length].bg,
                    color: PILL_COLORS[i % PILL_COLORS.length].text,
                    borderRadius: "20px", padding: "6px 16px",
                    fontSize: "13px", fontWeight: "500",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Description */}
            <div style={{ marginTop: "24px", marginLeft: "4px" }}>
              <p style={{ fontSize: "12px", color: "#9ca3af", marginBottom: "6px" }}>Breed description</p>
              <p style={{ fontSize: "15px", color: "#1a1a1a", lineHeight: "1.6" }}>{breed.description}</p>
            </div>

            {/* History */}
            <div style={{ marginTop: "24px", marginLeft: "4px" }}>
              <p style={{ fontSize: "12px", color: "#9ca3af", marginBottom: "6px" }}>Breed history</p>
              <p style={{ fontSize: "15px", color: "#1a1a1a", lineHeight: "1.6" }}>{breed.history}</p>
            </div>

          </div>
        </main>

        {/* Bottom nav */}
        <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-around", borderTop: "1px solid #f0f0f0", backgroundColor: "white", paddingTop: "12px", paddingBottom: "28px", flexShrink: 0 }}>
          {[
            { key: "home",      label: "Hjem",      src: "/homd.png" },
            { key: "favorites", label: "Favoritter", src: "/star.png" },
            { key: "chat",      label: "Chat",       src: "/text.png" },
            { key: "profile",   label: "Profil",     src: "/user.png" },
          ].map(({ key, label, src }) => (
            <button
              key={key}
              onClick={() => setActiveNav(key)}
              aria-label={label}
              style={{
                background: "none", border: "none", cursor: "pointer", padding: "8px",
                opacity: activeNav === key ? 1 : 0.4,
              }}
            >
              <img src={src} alt={label} width={24} height={24} />
            </button>
          ))}
        </nav>

      </div>
    </div>
  );
}
