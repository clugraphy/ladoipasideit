/** Illustration of the shop, shown on the home page of the "Magazin" view. */
export function Storefront() {
  const jars = [
    { x: 262, fill: '#F7941D' }, { x: 296, fill: '#B8431F' }, { x: 330, fill: '#A8D08D' },
    { x: 364, fill: '#F2C14E' }, { x: 398, fill: '#F7941D' }, { x: 432, fill: '#548235' }
  ];
  const stripes = Array.from({ length: 11 }, (_, index) => 32 + index * 44);

  return (
    <div className="storefront only-magazin" aria-hidden="true">
      <svg viewBox="0 0 560 420" focusable="false">
        {/* roof and wall */}
        <path d="M10 92 70 20h420l60 72z" fill="#9C4A2B" />
        <path d="M10 92h540l-10-12H20z" fill="#7A3820" />
        <path d="M32 92h496v328H32z" fill="#FFF8E8" />
        <path d="M478 92h50v328h-50z" fill="#EBDDBF" />
        {/* sign */}
        <path d="M60 106h440v56H60z" fill="#23421A" />
        <text x="280" y="146" textAnchor="middle" fill="#fff" fontSize="36" fontWeight="800" style={{ fontFamily: 'var(--font-shop), sans-serif' }}>
          La Doi Pași de IT
        </text>
        {/* door */}
        <path d="M74 206h122v202H74z" fill="#23421A" />
        <path d="M86 218h98v112H86z" fill="#BFE0E6" />
        <path d="M86 330V270l60-52h38z" fill="#DDF1F3" />
        <path d="M86 342h98v54H86z" fill="#345A1E" />
        <circle cx="178" cy="336" r="5" fill="#F7941D" />
        <path d="M106 262h58v26h-58z" fill="#fff" />
        <text x="135" y="281" textAnchor="middle" fill="#A34F00" fontSize="18" fontWeight="700" style={{ fontFamily: 'var(--font-shop), sans-serif' }}>
          Deschis
        </text>
        {/* window with a laptop among the jars */}
        <path d="M226 206h270v166H226z" fill="#23421A" />
        <path d="M238 218h246v142H238z" fill="#BFE0E6" />
        <path d="M238 360V300l94-82h84L254 360z" fill="#DDF1F3" />
        {jars.map(({ x, fill }) => (
          <g key={x}>
            <rect x={x} y="252" width="24" height="30" rx="4" fill={fill} />
            <rect x={x + 2} y="246" width="20" height="7" fill="#23421A" />
            <rect x={x + 4} y="262" width="16" height="10" fill="#fff" />
          </g>
        ))}
        <path d="M238 282h246v7H238z" fill="#9C6B3C" />
        <rect x="318" y="302" width="86" height="50" rx="4" fill="#1B1F2A" />
        <path d="m346 317-10 10 10 10M376 317l10 10-10 10M365 314l-8 26" fill="none" stroke="#F7941D" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M306 352h110l8 8H298z" fill="#C9CED6" />
        <path d="M254 330h40v30h-40zM432 324h36v36h-36z" fill="#C98D4F" />
        <path d="M254 330h40v8h-40zM432 324h36v8h-36z" fill="#A86F37" />
        {/* awning */}
        {stripes.map((x, index) => (
          <path key={x} d={`M${x} 176h44v34a22 20 0 0 1-44 0z`} fill={index % 2 ? '#fff' : '#F7941D'} />
        ))}
        <path d="M32 170h484v8H32z" fill="#C96F0A" />
        {/* the two steps in front of the door */}
        <path d="M64 396h142v12H64z" fill="#D8D2C2" />
        <path d="M52 408h166v12H52z" fill="#C4BDAA" />
        <path d="M226 372h270v10H226z" fill="#9C6B3C" />
      </svg>
    </div>
  );
}
