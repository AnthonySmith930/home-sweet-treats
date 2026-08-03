export default function BakeryLogoText() {
  return (
    <svg viewBox="0 0 500 260" className="w-full max-w-md mx-auto">
      {/* Arc path for "Home Sweet" - dome shape */}
      <path id="topArc" d="M 20 170 Q 250 40 480 170" fill="none" />

      {/* Arc path for "Treats" - shallow U-curve */}
      <path id="bottomArc" d="M 100 210 Q 250 250 400 210" fill="none" />

      <text className="font-castoro" fontSize="56" fill="black">
        <textPath href="#topArc" startOffset="50%" textAnchor="middle">
          Home Sweet
        </textPath>
      </text>

      <text className="font-pacifico treats-draw-on" fontSize="84">
        <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">
          Treats
        </textPath>
      </text>
    </svg>
  )
}
