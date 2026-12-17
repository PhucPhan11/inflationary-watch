interface Option<T extends string> {
  value: T;
  label: string;
  /** Set both when the label is in another language or is an abbreviation. */
  lang?: string;
  fullLabel?: string;
}

interface Props<T extends string> {
  label: string;
  options: Option<T>[];
  selected: T;
  onSelect: (value: T) => void;
}

/** A row of buttons where exactly one is selected. */
export function SegmentedControl<T extends string>({ label, options, selected, onSelect }: Props<T>) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          lang={option.lang}
          aria-label={option.fullLabel}
          aria-pressed={option.value === selected}
          onClick={() => onSelect(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
