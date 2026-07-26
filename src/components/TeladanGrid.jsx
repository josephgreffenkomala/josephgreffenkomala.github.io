import React, { useState } from "react";
import { teladanCharacters } from "../data/portfolio";

const colorMap = {
  first: { bg: "bg-first/15", text: "text-first", border: "border-first/30" },
  second: { bg: "bg-second/40", text: "text-fourth-dark", border: "border-second" },
  third: { bg: "bg-third-light/60", text: "text-third-dark", border: "border-third" },
  fourth: { bg: "bg-fourth-light", text: "text-fourth-dark", border: "border-fourth" },
  fifth: { bg: "bg-fifth-light", text: "text-fifth-dark", border: "border-fifth" },
  sixth: { bg: "bg-sixth/15", text: "text-sixth", border: "border-sixth/30" },
};

export default function TeladanGrid() {
  const [activeId, setActiveId] = useState(
    teladanCharacters.find((c) => c.grew)?.id ?? null
  );

  const grownCharacters = teladanCharacters.filter((c) => c.grew);
  const otherCharacters = teladanCharacters.filter((c) => !c.grew);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {teladanCharacters.map((character) => {
          const colors = colorMap[character.color] ?? colorMap.first;
          const isActive = activeId === character.id;
          return (
            <button
              key={character.id}
              type="button"
              onClick={() => setActiveId(isActive ? null : character.id)}
              className={`rounded-full border-2 px-3 py-1.5 text-sm font-lusitana transition-all ${
                isActive
                  ? `${colors.bg} border-black font-bold shadow-card-sm`
                  : "border-black/20 bg-white hover:border-black/50"
              } ${!character.grew ? "opacity-60" : ""}`}
            >
              {character.name}
              {character.grew && (
                <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-fifth"></span>
              )}
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {grownCharacters.map((character) => {
          const colors = colorMap[character.color] ?? colorMap.first;
          const isExpanded = activeId === character.id;
          return (
            <article
              key={character.id}
              className={`card-surface card-surface-hover cursor-pointer p-6 transition-all ${
                isExpanded ? `ring-2 ring-offset-2 ${colors.border}` : ""
              }`}
              onClick={() => setActiveId(isExpanded ? null : character.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveId(isExpanded ? null : character.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-expanded={isExpanded}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${colors.bg} ${colors.text}`}
                  >
                    Grew this year
                  </span>
                  <h3 className="mt-2 font-itim text-xl">{character.name}</h3>
                </div>
                <span className="text-2xl text-ink-muted">{isExpanded ? "−" : "+"}</span>
              </div>
              {(isExpanded || !activeId) && (
                <p className="mt-4 text-sm leading-relaxed text-ink-muted font-lusitana whitespace-pre-line">
                  {character.reflection}
                </p>
              )}
            </article>
          );
        })}
      </div>

      {otherCharacters.length > 0 && (
        <div className="mt-8">
          <p className="mb-3 text-sm text-ink-muted font-lusitana">
            Other TELADAN characteristics — tap to note growth areas for Stage 2:
          </p>
          <div className="flex flex-wrap gap-2">
            {otherCharacters.map((character) => (
              <span
                key={character.id}
                className="rounded-xl border-2 border-dashed border-black/25 px-3 py-1.5 text-sm font-lusitana text-ink-muted"
              >
                {character.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
