"use client";

interface TapCardProps {
  emoji?: string;
  label: string;
  description?: string;
  selected: boolean;
  onClick: () => void;
  multiSelect?: boolean;
}

export default function TapCard({
  emoji,
  label,
  description,
  selected,
  onClick,
  multiSelect = false,
}: TapCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'w-full text-left rounded-2xl border-2 px-5 py-4 transition-all duration-150',
        'min-h-[56px] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-primary',
        selected
          ? 'border-primary bg-primary/8 text-foreground shadow-sm'
          : 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted',
      ].join(' ')}
      aria-pressed={selected}
    >
      <div className="flex items-start gap-3">
        {emoji && (
          <span className="text-2xl leading-none mt-0.5 shrink-0">{emoji}</span>
        )}
        <div className="flex-1 min-w-0">
          <span className="font-bold text-base block leading-snug">{label}</span>
          {description && (
            <span className="text-sm text-muted-foreground mt-0.5 block leading-snug">
              {description}
            </span>
          )}
        </div>
        {multiSelect && (
          <div
            className={[
              'w-5 h-5 rounded shrink-0 mt-0.5 border-2 flex items-center justify-center transition-colors',
              selected ? 'bg-primary border-primary' : 'border-border',
            ].join(' ')}
          >
            {selected && (
              <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                <path
                  d="M1 4.5L4 7.5L10 1"
                  stroke="white"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
        )}
      </div>
    </button>
  );
}
