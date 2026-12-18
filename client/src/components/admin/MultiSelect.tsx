import { cn } from "../../utils/helpers";

interface Props {
  id: string;
  options: Array<[string, string]>;
  value: unknown;
  onChange: (ids: string[]) => void;
  invalid: boolean;
  describedBy?: string;
}

export default function MultiSelect({
  id,
  options,
  value,
  onChange,
  invalid,
  describedBy,
}: Props) {
  // Older projects have a single category ID.
  const selected = Array.isArray(value)
    ? value.map(String)
    : value == null
      ? []
      : [String(value)];

  function toggle(key: string) {
    onChange(
      selected.includes(key)
        ? selected.filter((v) => v !== key)
        : [...selected, key],
    );
  }

  return (
    <div
      role="group"
      aria-labelledby={`${id}_label`}
      aria-describedby={describedBy}
      aria-invalid={invalid}
      className={cn(
        "grid max-h-52 gap-1 overflow-y-auto rounded-lg border bg-white p-2 shadow-xs",
        invalid ? "border-red-400" : "border-slate-300",
      )}
    >
      {options.map(([key, name]) => {
        const checked = selected.includes(key);
        return (
          <label
            key={key}
            className={cn(
              "flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-2 text-sm text-slate-800",
              checked ? "bg-brand/10" : "hover:bg-slate-50",
            )}
          >
            <input
              type="checkbox"
              value={key}
              checked={checked}
              onChange={() => toggle(key)}
              className="size-4 shrink-0 accent-brand"
            />
            {name}
          </label>
        );
      })}
      {!options.length && (
        <p className="p-2 text-sm text-slate-500">No options available.</p>
      )}
    </div>
  );
}
