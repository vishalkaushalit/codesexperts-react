import { lazy, Suspense } from "react";
import useApi from "../../hooks/useApi";
import type { Row } from "../../types/models";
import { cn } from "../../utils/helpers";
import type { Field } from "./crud/resource";
import ImageInput from "./ImageInput";
import MultiSelect from "./MultiSelect";
import { inputClass, LoadingBlock } from "./ui";

const RichTextEditor = lazy(() => import("./RichTextEditor"));

interface Props {
  field: Field;
  value: unknown;
  onChange: (value: unknown) => void;
  error?: string;
  isEdit?: boolean;
}

export default function FormField({
  field,
  value,
  onChange,
  error,
  isEdit,
}: Props) {
  const {
    name,
    label,
    type = "text",
    required,
    placeholder,
    hint,
    max,
    rows,
    suggestions,
    optionsFrom,
  } = field;
  const lookup = useApi<{ data: Row[] }>(
    optionsFrom ? `/admin/${optionsFrom.resource}/options` : null,
  );
  const options = optionsFrom
    ? (lookup.data?.data ?? []).map((row): [string, string] => [
        String(row[optionsFrom.value]),
        String(row[optionsFrom.label]),
      ])
    : (field.options ?? []);
  const id = `field_${name}`;
  const hintId = `${id}_hint`;
  const errorId = `${id}_error`;
  const describedBy = cn(hint && hintId, error && errorId) || undefined;
  const invalid = Boolean(error);
  const text = String(value ?? "");

  if (type === "checkbox") {
    return (
      <label
        htmlFor={id}
        className="flex items-center gap-2.5 text-sm text-slate-700"
      >
        <input
          type="checkbox"
          id={id}
          checked={Boolean(value)}
          onChange={(e) => onChange(e.target.checked)}
          className="size-4 rounded border-slate-300 accent-brand"
        />
        {label}
      </label>
    );
  }

  const common = {
    id,
    value: text,
    "aria-invalid": invalid,
    "aria-describedby": describedBy,
    className: inputClass(invalid),
  };
  const Label = type === "multiselect" ? "span" : "label";

  function control() {
    if (lookup.loading)
      return (
        <p role="status" className="text-sm text-slate-500">
          Loading options…
        </p>
      );
    if (lookup.error)
      return (
        <p role="alert" className="text-sm text-red-600">
          {lookup.error.message}
        </p>
      );

    switch (type) {
      case "image":
        return (
          <ImageInput
            id={id}
            field={field}
            current={text}
            onChange={onChange}
            invalid={invalid}
            describedBy={describedBy}
            isEdit={isEdit}
          />
        );
      case "richtext":
        return (
          <Suspense fallback={<LoadingBlock />}>
            <RichTextEditor
              id={id}
              value={text}
              onChange={onChange}
              invalid={invalid}
              describedBy={describedBy}
            />
          </Suspense>
        );
      case "multiselect":
        return (
          <MultiSelect
            id={id}
            options={options}
            value={value}
            onChange={onChange}
            invalid={invalid}
            describedBy={describedBy}
          />
        );
      case "textarea":
        return (
          <textarea
            {...common}
            rows={rows ?? 4}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
          />
        );
      case "select":
        return (
          <select {...common} onChange={(e) => onChange(e.target.value)}>
            <option value="">Select {label.toLowerCase()}…</option>
            {options.map(([key, text]) => (
              <option key={key} value={key}>
                {text}
              </option>
            ))}
          </select>
        );
      default:
        return (
          <>
            <input
              {...common}
              type={type}
              placeholder={placeholder}
              list={suggestions && `${id}_list`}
              onChange={(e) => onChange(e.target.value)}
            />
            {suggestions && (
              <datalist id={`${id}_list`}>
                {suggestions.map((suggestion) => (
                  <option key={suggestion} value={suggestion} />
                ))}
              </datalist>
            )}
          </>
        );
    }
  }

  return (
    <div>
      <Label
        id={`${id}_label`}
        htmlFor={type === "multiselect" ? undefined : id}
        className="mb-1.5 block text-sm font-medium text-slate-700"
      >
        {label}
        {required && !(type === "image" && isEdit) && (
          <span className="text-red-500"> *</span>
        )}
      </Label>
      {control()}
      <div className="mt-1.5 flex justify-between gap-3">
        <div>
          {error && (
            <p id={errorId} className="text-sm text-red-600">
              {error}
            </p>
          )}
          {hint && (
            <p id={hintId} className="text-xs text-slate-500">
              {hint}
              {type === "image" &&
                isEdit &&
                " Leave empty to keep the current image."}
            </p>
          )}
        </div>
        {max && (
          <p
            className={cn(
              "shrink-0 text-xs tabular-nums",
              text.length > max
                ? "font-semibold text-red-600"
                : "text-slate-400",
            )}
          >
            {text.length}/{max}
          </p>
        )}
      </div>
    </div>
  );
}
