// The company wordmark, set on a single line. Placements only set the
// font-size; weight, tracking and case come from the .wordmark rule.
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={className ? `wordmark ${className}` : "wordmark"}>
      storeybox &amp; co.
    </span>
  );
}
