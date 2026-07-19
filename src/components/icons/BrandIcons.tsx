interface IconProps {
  className?: string;
}

export function FiverrIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.5 8.5h-3.7V8c0-1.03.5-1.5 1.6-1.5h.7V3.2L20.3 3.1c-.6-.1-1.3-.2-2-.2-2.6 0-4 1.5-4 4.2v1.4H12v3.4h2.3V21h3.8v-9.1h2.9l.5-3.4zM8.9 8.5h-3.8V21h3.8V8.5zM7 3c-1.3 0-2.3 1-2.3 2.2S5.7 7.5 7 7.5s2.3-1 2.3-2.3S8.3 3 7 3zM1.5 8.5v3h2.3V21H1.5v-3.4H0V8.5h1.5z" />
    </svg>
  );
}

export function UpworkIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.6 8.4c-1.9 0-3.3 1.2-3.9 2.9-.6-1-1.2-2.1-1.6-3.1H10v6.5c0 1.4-1.1 2.5-2.5 2.5S5 16.1 5 14.7v-6.3H2v6.3c0 3 2.5 5.5 5.5 5.5s5.5-2.5 5.5-5.5v-1.5c.5 1 1.1 2.1 1.6 3.1L12.9 21h3.2l-1.5-4.3c.7.4 1.5.6 2.4.6 2.4 0 4.3-2 4.3-4.5s-1.3-4.4-2.7-4.4zm.1 6.4c-1 0-1.9-.6-2.4-1.5.4-1.3 1.2-2.4 2.4-2.4 1.2 0 2 1 2 2s-.9 1.9-2 1.9z" />
    </svg>
  );
}
