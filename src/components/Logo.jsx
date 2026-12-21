export default function Logo({ light = false, onClick }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`} onClick={onClick}>
      <svg className="logo__mark" viewBox="0 0 44 38" aria-hidden="true">
        <path d="M2.5 27C7 14 13 6.5 22 6.5S37 14 41.5 27" />
        <path d="M9.5 31.5C12.5 22.5 16.8 17.5 22 17.5s9.5 5 12.5 14" />
        <circle cx="22" cy="31.8" r="1.9" fill="currentColor" stroke="none" />
      </svg>
      <span className="logo__word">aranya</span>
    </span>
  );
}
