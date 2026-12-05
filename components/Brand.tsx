/* The pakupyâ (^): the brand's one mark. */
export const CARET_PATH = "M16 88 L50 12 L84 88 L65 88 L50 53 L35 88 Z";

export function Caret({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg className={`caret ${className}`} viewBox="12 10 76 80" aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title && <title>{title}</title>}
      <path d={CARET_PATH} />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`wm ${className}`} aria-label="Filipinolohiya" role="img">
      <span aria-hidden="true">Filipino</span>
      <i aria-hidden="true"><Caret /></i>
      <span aria-hidden="true">lohiya</span>
    </span>
  );
}
