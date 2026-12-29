/** Shows that a picture opens larger. The button around it carries the accessible name. */
export default function ExpandMark({ place = 'bottom-3 right-3' }: { place?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute ${place} flex h-9 w-9 items-center justify-center rounded-control border border-line bg-panel text-ink`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
      </svg>
    </span>
  );
}
