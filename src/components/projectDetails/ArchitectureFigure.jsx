export default function ArchitectureFigure({ flow, caption }) {
  return (
    <figure className="cs-architecture">
      <svg viewBox="0 0 280 234" aria-hidden="true" focusable="false">
        {[0, 1, 2].map((row) => (
          <g key={flow[row * 2]} transform={`translate(0 ${row * 92})`}>
            <rect x="16" y="2" width="248" height="44" rx="8" />
            <text x="140" y="30" textAnchor="middle">{flow[row * 2]}</text>
            {row < 2 && <>
              <path d="M30 47v38m-5-6 5 7 5-7" />
              <text className="cs-edge" x="43" y="72">{flow[row * 2 + 1]}</text>
            </>}
          </g>
        ))}
      </svg>
      <figcaption><h3>How the parts connect</h3><p>{caption}</p></figcaption>
    </figure>
  );
}
