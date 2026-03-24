"use client";

import { useState, useRef } from "react";

const MENU_DATA = [
  {
    label: "Bad",
    slug: "/bad",
    children: [
      { label: "Baderomsinnredning", slug: "/bad/baderomsinnredning" },
      { label: "Baderomspanel", slug: "/bad/baderomspanel" },
      { label: "Blandebatteri", slug: "/bad/blandebatteri" },
      { label: "Dusj", slug: "/bad/dusj" },
      { label: "Toalett", slug: "/bad/toalett" },
      { label: "Hvitevarer baderom", slug: "/bad/hvitevarer-baderom" },
    ],
  },
  {
    label: "Kjøkken",
    slug: "/kjokken",
    children: [
      { label: "Armatur og tilbehør", slug: "/kjokken/armatur-og-tilbehor" },
      {
        label: "Hvitevarer kjøkken",
        slug: "/kjokken/hvitevarer-kjokken",
        children: [
          { label: "Oppvaskmaskin", slug: "/kjokken/hvitevarer-kjokken/oppvaskmaskin" },
          { label: "Kjøleskap", slug: "/kjokken/hvitevarer-kjokken/kjoleskap" },
          { label: "Stekeovn", slug: "/kjokken/hvitevarer-kjokken/stekeovn" },
          { label: "Platetopp", slug: "/kjokken/hvitevarer-kjokken/platetopp" },
        ],
      },
      { label: "Kjøkkenvifter", slug: "/kjokken/kjokkenvifte" },
      { label: "Benkeplater", slug: "/kjokken/benkeplater" },
    ],
  },
  {
    label: "Dør og vindu",
    slug: null,
    groups: [
      {
        groupLabel: "Dør",
        slug: "/dor",
        children: [
          { label: "Innerdør", slug: "/dor/innerdor" },
          {
            label: "Ytterdør",
            slug: "/dor/ytterdor",
            children: [
              { label: "Ytterdør med vindu", slug: "/dor/ytterdor/ytterdor-med-vindu" },
            ],
          },
          { label: "Balkongdør", slug: "/dor/balkongdor" },
          {
            label: "Branndør",
            slug: "/dor/branndor",
            children: [
              { label: "Lydtett dør", slug: "/dor/lydtett-dor" },
            ],
          },
          { label: "Andre dørtyper", slug: "/dor/andre-dortyper" },
          { label: "Innspeksjonsluke", slug: "/dor/innspeksjonsluke" },
          { label: "Dørhåndtak og beslag", slug: "/dor/dorhandtak-og-beslag" },
          { label: "Dørlåser", slug: "/dor/dorlaser" },
          {
            label: "Dørkarm",
            slug: "/dor/dorkarm",
            children: [
              { label: "Behandlet", slug: "/dor/dorkarm/karm-behandlet" },
              { label: "Ubehandlet", slug: "/dor/dorkarm/karm-ubehandlet" },
              { label: "Til skyvedør", slug: "/dor/dorkarm/karm-til-skyvedor" },
            ],
          },
        ],
      },
      {
        groupLabel: "Vindu",
        slug: "/vindu",
        children: [
          { label: "PVC vindu", slug: "/vindu/pvc-vindu" },
          { label: "Vindu i tre", slug: "/vindu/vindu-i-tre" },
          { label: "Takvindu", slug: "/vindu/takvindu" },
          { label: "Garasjevindu", slug: "/vindu/garasjevindu" },
          { label: "Vindusbeslag", slug: "/vindu/vindusbeslag" },
          { label: "Vinduslåser", slug: "/vindu/vinduslaser" },
          { label: "Vindustilbehør", slug: "/vindu/vindustilbehor" },
          {
            label: "Solskjerming",
            slug: "/vindu/solskjerming",
            children: [
              { label: "Persienner", slug: "/vindu/solskjerming/persienner" },
              { label: "Plissegardiner", slug: "/vindu/solskjerming/plissegardiner" },
              { label: "Gardiner", slug: "/vindu/solskjerming/gardiner" },
              { label: "Myggnetting", slug: "/vindu/solskjerming/myggnetting-vindu" },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "Trelast og byggevarer",
    slug: null,
    groups: [
      {
        groupLabel: "Trelast",
        slug: "/trelast",
        children: [
          { label: "Konstruksjonsvirke", slug: "/trelast/konstruksjonsvirke" },
          { label: "Limtre", slug: "/trelast/limtre" },
          { label: "Rekker og lekter", slug: "/trelast/rekker-og-lekter" },
          { label: "Utvendig kledning", slug: "/trelast/utvendig-kledning" },
          { label: "Rupanel", slug: "/trelast/rupanel" },
          { label: "Vannbrett", slug: "/trelast/vannbrett" },
          { label: "Altanrekke", slug: "/trelast/altanrekke" },
          { label: "Stolper og rekkverk", slug: "/trelast/stolper-og-rekkverk" },
          { label: "Annen høvellast", slug: "/trelast/annen-hovellast" },
        ],
      },
      {
        groupLabel: "Byggevarer",
        slug: null,
        children: [
          { label: "Bygningsisolasjon", slug: "/byggevarer/bygningsisolasjon" },
          { label: "Byggfolie", slug: "/byggevarer/byggfolie" },
          { label: "Vindsperre", slug: "/byggevarer/vindsperre" },
          { label: "Himling", slug: "/byggevarer/himling" },
          { label: "Papp produkter", slug: "/byggevarer/papp-produkter" },
        ],
      },
      {
        groupLabel: "Bygningsplater",
        slug: "/bygningsplater",
        children: [
          { label: "Gipsplater", slug: "/bygningsplater/gipsplater" },
          { label: "OSB plater", slug: "/bygningsplater/osb-plater" },
          { label: "Sponplater", slug: "/bygningsplater/sponplater" },
          { label: "Kryssfiner", slug: "/bygningsplater/kryssfiner" },
          { label: "MDF plater", slug: "/bygningsplater/mdf-plater" },
          { label: "Trefiberplater", slug: "/bygningsplater/trefiberplater" },
          { label: "Fasadeplater", slug: "/bygningsplater/fasadeplater" },
          { label: "Spesialplater og tilbehør", slug: "/bygningsplater/spesialplater-og-tilbehor" },
          { label: "Hobbyplater", slug: "/bygningsplater/hobbyplater" },
          { label: "Våtromsplater", slug: "/bygningsplater/vatromsplater" },
        ],
      },
      {
        groupLabel: "Innvendig panel",
        slug: "/innvendig-panel",
        children: [
          { label: "Heltrepanel", slug: "/innvendig-panel/heltrepanel" },
          { label: "MDF veggplater", slug: "/innvendig-panel/mdf-veggplater" },
        ],
      },
      {
        groupLabel: "Listverk og utforinger",
        slug: "/listverk-og-utforinger",
        children: [
          { label: "Ubehandlet", slug: "/listverk-og-utforinger/listverk-ubehandlet" },
          { label: "Behandlet", slug: "/listverk-og-utforinger/listverk-behandlet" },
          { label: "Eik", slug: "/listverk-og-utforinger/listverk-i-eik" },
          { label: "MDF", slug: "/listverk-og-utforinger/listverk-mdf" },
          { label: "Plast og metall", slug: "/listverk-og-utforinger/listverk-plast-og-metall" },
          { label: "Dekorklosser og tilbehør", slug: "/listverk-og-utforinger/dekorklosser-og-tilbehor" },
          { label: "Utforinger", slug: "/listverk-og-utforinger/utforinger" },
          { label: "Utforing vindu", slug: "/listverk-og-utforinger/utforing-vindu" },
        ],
      },
      {
        groupLabel: "Mur og grunn",
        slug: "/mur-og-grunn",
        children: [
          { label: "Blokker, teglstein og lettklinker", slug: "/mur-og-grunn/blokker-teglstein-og-lettklinker" },
          { label: "Sement og mørtel", slug: "/mur-og-grunn/sement-og-mortel" },
          { label: "Forskalingsutstyr", slug: "/mur-og-grunn/forskalingsutstyr" },
          { label: "Armeringsnett", slug: "/mur-og-grunn/armeringsnett" },
          { label: "Grunnmursplater og fiberduk", slug: "/mur-og-grunn/grunnmursplater-og-fiberduk" },
          { label: "Radonsperrer", slug: "/mur-og-grunn/radonsperrer" },
          { label: "Dreneringsprodukter", slug: "/mur-og-grunn/dreneringsprodukter" },
          { label: "Vanntetting", slug: "/mur-og-grunn/vanntetting" },
          { label: "Rør og rørdeler", slug: "/mur-og-grunn/ror-og-rordeler" },
          { label: "Sand og pukk", slug: "/mur-og-grunn/sand-og-pukk" },
        ],
      },
      {
        groupLabel: "Stål og metaller",
        slug: "/stal-og-metaller",
        children: [
          { label: "Armeringsprodukter", slug: "/stal-og-metaller/armeringsprodukter" },
          { label: "Stålbjelker", slug: "/stal-og-metaller/stalbjelker" },
          { label: "Stålstender", slug: "/stal-og-metaller/stalstender" },
        ],
      },
      {
        groupLabel: "Tak",
        slug: "/tak",
        children: [
          { label: "Takstein", slug: "/tak/takstein" },
          { label: "Takplater", slug: "/tak/takplater" },
          { label: "Asfalt takbelegg", slug: "/tak/asfalt-takbelegg" },
          { label: "Takbelegg plast", slug: "/tak/takbelegg-plast" },
          { label: "Takrenner og beslag", slug: "/tak/takrenner-og-beslag" },
          { label: "Taksikring", slug: "/tak/taksikring" },
        ],
      },
    ],
  },
  {
    label: "Maling",
    slug: "/maling",
    children: [
      { label: "Interiørmaling", slug: "/maling/maling-interior" },
      { label: "Utendørs maling", slug: "/maling/utendors-maling" },
      { label: "Beis", slug: "/maling/beis" },
      { label: "Tre- og båtpleie", slug: "/maling/tre-og-batpleieprodukter" },
      { label: "Spraymaling", slug: "/maling/spraymaling" },
      { label: "Epoxy og herdeplast", slug: "/maling/epoxy-og-herdeplastbelegg" },
      { label: "Sparkel og avrettingsmasse", slug: "/maling/sparkel-og-avrettingsmasse" },
      { label: "Lim og fug", slug: "/maling/lim-og-fug" },
      { label: "Maleverktøy", slug: "/maling/maleverktoy" },
      { label: "Lim- og fugeverktøy", slug: "/maling/lim-og-fugeverktoy" },
      { label: "Pleiemidler interiør", slug: "/maling/pleiemidler-interior" },
      { label: "Tilsettingsstoffer", slug: "/maling/tilsettingsstoffer" },
      { label: "Tapet", slug: "/maling/tapet" },
      { label: "Tape", slug: "/maling/tape" },
      { label: "Rengjøring", slug: "/maling/rengoringsprodukter" },
      { label: "Vask og rensemidler", slug: "/maling/vask-og-rensemidler" },
    ],
  },
  {
    label: "Interiør",
    slug: null,
    groups: [
      {
        groupLabel: "Garderobe",
        slug: null,
        children: [
          { label: "Garderobeskap", slug: "/garderobe/garderobeskap" },
          { label: "Skyvedørsgarderobe", slug: "/garderobe/skyvedorsgarderobe" },
          { label: "Garderobeinnredning", slug: "/garderobe/garderobeinnredning" },
          { label: "Knaggrekke", slug: "/garderobe/knaggrekke" },
        ],
      },
      {
        groupLabel: "Oppbevaring",
        slug: null,
        children: [
          { label: "Hyller, bokser og kurver", slug: "/oppbevaring/hyller-bokser-kurver" },
        ],
      },
    ],
  },
  {
    label: "Varme og ventilasjon",
    slug: "/varme-og-ventilasjon",
    children: [
      { label: "Panelovn", slug: "/varme-og-ventilasjon/panelovn" },
      { label: "Peisovn", slug: "/varme-og-ventilasjon/peisovn" },
      { label: "Varmeovn", slug: "/varme-og-ventilasjon/varmeovn" },
      { label: "Vifteovn", slug: "/varme-og-ventilasjon/vifteovn" },
      { label: "Ventilasjon", slug: "/varme-og-ventilasjon/ventilasjon" },
      { label: "Terrassevarmer", slug: "/varme-og-ventilasjon/terrassevarmer" },
    ],
  },
  {
    label: "Gulv",
    slug: "/gulv",
    children: [
      { label: "Parkettgulv", slug: "/gulv/parkettgulv" },
      { label: "Laminatgulv", slug: "/gulv/laminatgulv" },
      { label: "Klikkvinyl", slug: "/gulv/klikkvinyl" },
      { label: "Heltregulv", slug: "/gulv/heltregulv" },
      { label: "Kork gulv", slug: "/gulv/kork-gulv" },
      { label: "Gulvbelegg og vinyl", slug: "/gulv/gulvbelegg" },
      { label: "Gulvtilbehør", slug: "/gulv/gulvtilbehor" },
    ],
  },
  {
    label: "Elektrisk",
    slug: "/elektrisk",
    children: [
      { label: "Stikkontakter", slug: "/elektrisk/stikkontakter" },
      { label: "Brytere", slug: "/elektrisk/brytere" },
      { label: "Sikringsmateriell", slug: "/elektrisk/sikringsmateriell" },
      { label: "Skjøteledning", slug: "/elektrisk/skjoteledning" },
      {
        label: "Belysning",
        slug: "/elektrisk/belysning",
        children: [
          { label: "Innendørs", slug: "/elektrisk/belysning/innendors" },
          { label: "Utendørs", slug: "/elektrisk/belysning/utendors" },
        ],
      },
      { label: "Smart hjem", slug: "/elektrisk/smart-hjem" },
      { label: "Batteri", slug: "/elektrisk/batteri" },
      { label: "Røykvarslere", slug: "/elektrisk/roykvarslere" },
      { label: "Varmekabel", slug: "/elektrisk/varmekabel" },
    ],
  },
];

function ChevronDown({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 6l4 4 4-4" />
    </svg>
  );
}

function Toast({ message, visible }) {
  return (
    <div style={{
      position: "fixed", bottom: 32, left: "50%",
      transform: `translateX(-50%) translateY(${visible ? 0 : 16}px)`,
      opacity: visible ? 1 : 0,
      background: "#000", color: "#fff",
      padding: "10px 24px", borderRadius: "6px",
      fontSize: "13px", fontWeight: 500,
      transition: "all 0.2s ease",
      pointerEvents: "none", zIndex: 9999,
      fontFamily: "'Geist', sans-serif",
    }}>
      {message}
    </div>
  );
}

function MegaMenuPanel({ item, onNavigate }) {
  if (item.groups) {
    return (
      <div style={{ display: "flex", flexWrap: "wrap", padding: "24px 16px", gap: 0 }}>
        {item.groups.map((group, gi) => (
          <div key={gi} style={{ minWidth: 175, maxWidth: 210, padding: "0 20px", marginBottom: 16 }}>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); if (group.slug) onNavigate(group.slug, group.groupLabel); }}
              style={{
                display: "block",
                fontSize: "11px", fontWeight: 600,
                color: "#000", textTransform: "uppercase",
                letterSpacing: "0.08em",
                paddingBottom: 8, marginBottom: 8,
                borderBottom: "1.5px solid #000",
                textDecoration: "none",
                cursor: group.slug ? "pointer" : "default",
              }}
            >
              {group.groupLabel}
            </a>
            {group.children.map((child, ci) => (
              <div key={ci}>
                <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); onNavigate(child.slug, child.label); }}
                  style={{
                    display: "block", padding: "4px 0",
                    fontSize: "13px", color: "#444",
                    textDecoration: "none", transition: "color 0.12s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#000"; e.currentTarget.style.fontWeight = "500"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "#444"; e.currentTarget.style.fontWeight = "400"; }}
                >
                  {child.label}
                </a>
                {child.children && (
                  <div style={{ paddingLeft: 14, borderLeft: "1px solid #ddd", marginBottom: 4 }}>
                    {child.children.map((sub, si) => (
                      <a key={si} href="#"
                        onClick={(e) => { e.preventDefault(); onNavigate(sub.slug, sub.label); }}
                        style={{
                          display: "block", padding: "3px 0",
                          fontSize: "12px", color: "#777",
                          textDecoration: "none", transition: "color 0.12s",
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = "#000"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = "#777"; }}
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }

  const cols = item.children.length > 10 ? 3 : item.children.length > 5 ? 2 : 1;
  return (
    <div style={{ padding: "24px 28px", minWidth: cols * 210 }}>
      {item.slug && (
        <a href="#"
          onClick={(e) => { e.preventDefault(); onNavigate(item.slug, `Alt innen ${item.label}`); }}
          style={{
            display: "inline-block", fontSize: "12px", fontWeight: 600,
            color: "#000", textDecoration: "none",
            marginBottom: 16, paddingBottom: 8,
            borderBottom: "1.5px solid #000",
          }}
        >
          Alt innen {item.label.toLowerCase()} →
        </a>
      )}
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: "0 36px" }}>
        {item.children.map((child, ci) => (
          <div key={ci}>
            <a href="#"
              onClick={(e) => { e.preventDefault(); onNavigate(child.slug, child.label); }}
              style={{
                display: "block", padding: "5px 0",
                fontSize: "13px", fontWeight: child.children ? 500 : 400,
                color: child.children ? "#000" : "#444",
                textDecoration: "none", transition: "color 0.12s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#000"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = child.children ? "#000" : "#444"; }}
            >
              {child.label}
            </a>
            {child.children && (
              <div style={{ paddingLeft: 14, borderLeft: "1px solid #ddd", marginBottom: 6 }}>
                {child.children.map((sub, si) => (
                  <a key={si} href="#"
                    onClick={(e) => { e.preventDefault(); onNavigate(sub.slug, sub.label); }}
                    style={{
                      display: "block", padding: "3px 0",
                      fontSize: "12px", color: "#777",
                      textDecoration: "none", transition: "color 0.12s",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "#000"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "#777"; }}
                  >
                    {sub.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function XLByggMenu() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [toast, setToast] = useState({ visible: false, message: "" });
  const timeoutRef = useRef(null);

  const showToast = (slug, label) => {
    setToast({ visible: true, message: `${label}  →  ${slug}` });
    setTimeout(() => setToast({ visible: false, message: "" }), 2200);
  };

  const enter = (i) => { clearTimeout(timeoutRef.current); setActiveMenu(i); };
  const leave = () => { timeoutRef.current = setTimeout(() => setActiveMenu(null), 180); };

  return (
    <div style={{ fontFamily: "'Geist', -apple-system, system-ui, sans-serif", minHeight: "100vh", background: "#fafafa" }}>
      <link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes dropIn { from { opacity: 0; transform: translateY(-6px) } to { opacity: 1; transform: translateY(0) } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>

      {/* Disclaimer */}
      <div style={{
        background: "#000", color: "#fff",
        padding: "10px 24px",
        fontSize: "12px", fontWeight: 400,
        textAlign: "center",
        letterSpacing: "0.01em",
        lineHeight: 1.5,
      }}>
        Dette er kun en test. Designet vil tilpasses merkevaren. Formålet er å se strukturen og få godkjenning på denne.
      </div>

      {/* Header */}
      <div style={{
        background: "#fff",
        borderBottom: "1px solid #e5e5e5",
        padding: "0 32px",
        height: 56,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <span style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "-0.03em", color: "#000" }}>
          XL-BYGG
        </span>
        <span style={{ fontSize: "11px", color: "#999", fontWeight: 400 }}>
          Menystruktur · {MENU_DATA.length} hovedkategorier
        </span>
      </div>

      {/* Nav */}
      <div style={{
        background: "#fff",
        borderBottom: "1px solid #e5e5e5",
        position: "relative",
      }}>
        <div style={{
          display: "flex", alignItems: "stretch",
          padding: "0 24px",
          maxWidth: 1280, margin: "0 auto",
        }}>
          {MENU_DATA.map((item, i) => (
            <div key={i}
              onMouseEnter={() => enter(i)}
              onMouseLeave={leave}
              style={{ position: "relative" }}
            >
              <button style={{
                display: "flex", alignItems: "center", gap: 5,
                padding: "13px 16px",
                fontSize: "13px",
                fontWeight: activeMenu === i ? 600 : 400,
                color: activeMenu === i ? "#000" : "#555",
                background: "none", border: "none",
                borderBottom: activeMenu === i ? "2px solid #000" : "2px solid transparent",
                cursor: "pointer", whiteSpace: "nowrap",
                fontFamily: "inherit",
                transition: "all 0.12s",
              }}>
                {item.label}
                <ChevronDown />
              </button>

              {activeMenu === i && (
                <div
                  onMouseEnter={() => enter(i)}
                  onMouseLeave={leave}
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: i >= MENU_DATA.length - 3 ? "auto" : 0,
                    right: i >= MENU_DATA.length - 3 ? 0 : "auto",
                    background: "#fff",
                    borderRadius: "0 0 8px 8px",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)",
                    border: "1px solid #eee",
                    borderTop: "none",
                    zIndex: 100,
                    animation: "dropIn 0.15s ease",
                    maxHeight: "72vh",
                    overflowY: "auto",
                  }}
                >
                  <MegaMenuPanel item={item} onNavigate={showToast} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "48px 32px", maxWidth: 720, margin: "0 auto" }}>
        <p style={{ fontSize: "14px", color: "#888", lineHeight: 1.7 }}>
          Hover over kategoriene for å se strukturen. Klikk for å se URL.
        </p>
      </div>

      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
}
