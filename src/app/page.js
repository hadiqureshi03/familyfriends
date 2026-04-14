"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import breeds from "@/data/breeds.json";

export default function Home() {
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState(new Set());
  const [activeNav, setActiveNav] = useState("home");

  const filtered = useMemo(
    () =>
      breeds.filter((b) =>
        b.name.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[#e0e0e0] flex justify-center">
      <div
        suppressHydrationWarning
        className="w-full max-w-[390px] min-h-screen bg-white flex flex-col shadow-2xl"
      >

        {/* Header */}
        <header className="flex items-center justify-between px-6 pt-10 pb-4 flex-shrink-0">
          <h1 className="text-[20px] font-extrabold text-[#1a1a1a] tracking-tight" style={{ marginTop: "30px", marginLeft: "25px" }}>
            FamilyFriends
          </h1>
          <button aria-label="Notifications" style={{ marginTop: "30px", marginRight: "25px" }}>
            <img src="/bellring.png" alt="Notifications" width={24} height={24} />
          </button>
        </header>

        {/* Search row */}
        <div className="flex items-center gap-3 px-6 pb-6 flex-shrink-0" style={{ paddingLeft: "24px", paddingTop: "18px" }}>
          <button
            className="flex-shrink-0"
            aria-label="Search"
          >
            <img src="/searchtool.png" alt="Search" width={50} height={52} />
          </button>
          <input
            suppressHydrationWarning
            type="text"
            placeholder="search breeds"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-full border border-[#ebebeb] bg-[#fafafa] px-5 text-[14px] text-[#1a1a1a] placeholder-[#b0b0b0] outline-none focus:border-[#E8907C] focus:bg-white"
            style={{ width: "273px", height: "52px", textAlign: "center" }}
          />
        </div>

        {/* Breed grid */}
        <main className="flex-1 overflow-y-auto no-scrollbar">
          <div style={{ padding: "35px 24px 40px 24px" }}>
            {filtered.length === 0 ? (
              <p className="text-center text-[15px] text-[#9ca3af] font-medium pt-12">
                Ingen racer fundet
              </p>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                }}
              >
                {filtered.map((breed) => {
                  const isFav = favorites.has(breed.id);
                  return (
                    <Link key={breed.id} href={`/breed/${breed.id}`} style={{ display: "block", textDecoration: "none", color: "inherit" }}>
                      {/* Image container */}
                      <div
                        style={{
                          position: "relative",
                          width: "100%",
                          height: "114px",
                          borderRadius: "16px",
                          overflow: "hidden",
                          backgroundColor: "#f0f0f0",
                        }}
                      >
                        <Image
                          src={breed.image.url}
                          alt={breed.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 390px) 50vw, 160px"
                        />
                        {/* Star button */}
                        <button
                          suppressHydrationWarning
                          onClick={(e) => toggleFavorite(e, breed.id)}
                          aria-label={isFav ? "Fjern favorit" : "Tilføj favorit"}
                          style={{
                            position: "absolute",
                            top: "8px",
                            right: "8px",
                            width: "28px",
                            height: "28px",
                            borderRadius: "50%",
                            background: "rgba(255,255,255,0.75)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            border: "none",
                            cursor: "pointer",
                          }}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill={isFav ? "#E8907C" : "none"}
                            stroke={isFav ? "#E8907C" : "#888"}
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                          </svg>
                        </button>
                      </div>

                      {/* Text */}
                      <div style={{ paddingTop: "12px" }}>
                        <h2
                          style={{
                            fontSize: "15px",
                            fontWeight: "700",
                            color: "#1a1a1a",
                            lineHeight: "1.25",
                          }}
                        >
                          {breed.name}
                        </h2>
                        <p
                          style={{
                            fontSize: "12px",
                            color: "#9ca3af",
                            marginTop: "4px",
                            lineHeight: "1.375",
                          }}
                        >
                          {breed.origin}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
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
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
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
