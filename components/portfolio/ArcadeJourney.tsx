const chapters = [
  { id: 'experience', label: 'Journey' },
  { id: 'work', label: 'Projects' },
  { id: 'skills', label: 'Toolkit' },
  { id: 'research', label: 'Research' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
] as const;

type Chapter = (typeof chapters)[number]['id'];

export function Checkpoint({ chapter }: { chapter: Chapter }) {
  const number = chapters.findIndex(item => item.id === chapter) + 1;
  return <p className="checkpoint-label" aria-hidden="true">Checkpoint {String(number).padStart(2, '0')}</p>;
}

export function JourneyMap() {
  return (
    <nav className="journey-map folio-wrap" aria-label="Journey checkpoints">
      <ol role="list">
        {chapters.map(({ id, label }, index) => (
          <li key={id}>
            <a href={'#' + id} data-journey-link>
              <span className="journey-map-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PixelWalker({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 42 60" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <path fill="#130f1c" opacity=".8" d="M5 57h32v2H5z" />
      <g className="walker-legs">
        <g className="walker-leg">
          <path fill="#171528" d="M10 39h11v15h-2v3H7v-5h3z" />
          <path fill="#505479" d="M12 40h7v10h-7z" />
          <path fill="#a7b4be" d="M9 53h9v2H9z" />
        </g>
        <g className="walker-leg">
          <path fill="#171528" d="M21 39h11v13h3v5H23v-2h-2z" />
          <path fill="#393c61" d="M23 40h7v10h-7z" />
          <path fill="#85939f" d="M24 53h9v2h-9z" />
        </g>
      </g>
      <path fill="#171523" d="M10 25h22v2h4v4h2v11h-8v2H12v-2H4V31h2v-4h4z" />
      <path fill="#dbded3" d="M11 27h8v3h4v-3h8v3h4v7h-5v5H12v-5H7v-7h4z" />
      <path fill="#a6b4b3" d="M8 34h4v8H8zm21 0h5v7h-4v1h-3v-8h2z" />
      <path fill="#bf815b" d="M6 37h5v4H6zm26 0h4v4h-4zM17 23h8v6h-8z" />
      <path fill="#191423" d="M12 3h20v2h5v5h2v9h-3v4h-3v3H12v-3H8v-4H5v-7h2V8h3V5h2z" />
      <path fill="#ad694a" d="M10 13h24v3h3v4h-4v3h-4v2H15v-2h-4v-3H8v-4h2z" />
      <path fill="#dba27a" d="M12 11h21v7h-3v4H16v-2h-4z" />
      <path fill="#282131" d="M10 7h4V5h15v1h5v4h2v5h-4v-4h-8v1H11v4H7v-5h3z" />
      <path fill="#66506e" d="M13 8h5V7h11v1h3v2H21v1h-8z" />
      <path fill="#26212c" d="M10 14h10v1h3v-1h11v5H24v-3h-4v3h-9v-3h-1z" />
      <path fill="#d5efdd" d="M12 15h6v2h-6zm13 0h7v2h-7z" />
      <path fill="#492c39" d="M16 20h4v-1h5v1h4v2H16z" />
      <path fill="#eab471" d="M19 28h4v2h-1v4h-1v-4h-2z" />
    </svg>
  );
}
