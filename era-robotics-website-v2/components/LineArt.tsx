export type LineArtType = "robotics" | "integration" | "physical-ai" | "edge" | "vision";

export default function LineArt({ type }: { type: LineArtType }) {
  const common = {
    viewBox: "0 0 360 250",
    className: "line-art",
    "aria-hidden": true,
  } as const;

  if (type === "robotics") {
    return (
      <svg {...common}>
        <rect x="38" y="34" width="284" height="178" />
        <path d="M70 172 C105 110, 147 194, 184 126 S250 74, 294 116" />
        <circle cx="70" cy="172" r="7" />
        <circle cx="184" cy="126" r="7" className="core" />
        <circle cx="294" cy="116" r="7" />
        <rect x="104" y="64" width="54" height="34" />
        <rect x="226" y="154" width="50" height="30" />
        <path d="M38 132 H322" className="dash" />
        <path d="M180 34 V212" className="dash" />
      </svg>
    );
  }

  if (type === "integration") {
    return (
      <svg {...common}>
        <rect x="38" y="96" width="72" height="54" />
        <rect x="144" y="42" width="72" height="54" />
        <rect x="144" y="158" width="72" height="54" />
        <rect x="250" y="96" width="72" height="54" />
        <path d="M110 123 H144" />
        <path d="M216 69 C244 69 224 123 250 123" />
        <path d="M216 185 C244 185 224 123 250 123" />
        <circle cx="127" cy="123" r="4" className="core" />
        <circle cx="232" cy="88" r="4" />
        <circle cx="232" cy="166" r="4" />
        <path d="M74 96 V66 H180" className="dash" />
        <path d="M286 150 V184 H216" className="dash" />
      </svg>
    );
  }

  if (type === "physical-ai") {
    return (
      <svg {...common}>
        <circle cx="180" cy="124" r="34" />
        <circle cx="180" cy="124" r="72" />
        <circle cx="180" cy="124" r="106" className="dash" />
        <circle cx="180" cy="18" r="7" />
        <circle cx="286" cy="124" r="7" />
        <circle cx="180" cy="230" r="7" />
        <circle cx="74" cy="124" r="7" />
        <path d="M180 25 V90" />
        <path d="M279 124 H214" />
        <path d="M180 223 V158" />
        <path d="M81 124 H146" />
        <circle cx="180" cy="124" r="9" className="core" />
      </svg>
    );
  }

  if (type === "edge") {
    return (
      <svg {...common}>
        <path d="M76 74 L154 112 L230 58 L290 126 L216 190 L126 178 L76 74" />
        <path d="M154 112 L126 178" />
        <path d="M154 112 L216 190" />
        <path d="M230 58 L216 190" />
        <path d="M76 74 L290 126" className="dash" />
        <circle cx="76" cy="74" r="10" />
        <circle cx="154" cy="112" r="12" className="core" />
        <circle cx="230" cy="58" r="9" />
        <circle cx="290" cy="126" r="11" />
        <circle cx="216" cy="190" r="10" />
        <circle cx="126" cy="178" r="8" />
        <circle cx="154" cy="112" r="30" className="dash" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <rect x="44" y="34" width="272" height="182" />
      <path d="M44 78 H316" className="dash" />
      <path d="M44 124 H316" className="dash" />
      <path d="M44 170 H316" className="dash" />
      <path d="M98 34 V216" className="dash" />
      <path d="M180 34 V216" className="dash" />
      <path d="M262 34 V216" className="dash" />
      <rect x="104" y="74" width="94" height="68" />
      <rect x="216" y="118" width="66" height="52" />
      <circle cx="151" cy="108" r="6" className="core" />
      <path d="M151 108 L249 144" />
    </svg>
  );
}
