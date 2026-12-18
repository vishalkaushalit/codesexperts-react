import { useEffect, useState } from "react";
import { ImageUp } from "lucide-react";
import { cn, uploadUrl } from "../../utils/helpers";
import type { Field } from "./crud/resource";

export default function ImageInput({
  id,
  field,
  current,
  onChange,
  invalid,
  describedBy,
  isEdit,
}: {
  id: string;
  field: Field;
  current: string;
  onChange: (file: File | null) => void;
  invalid: boolean;
  describedBy?: string;
  isEdit?: boolean;
}) {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  useEffect(
    () => () => void (preview && URL.revokeObjectURL(preview)),
    [preview],
  );

  const shown = preview ?? (current ? uploadUrl(current) : null);

  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-lg border border-dashed bg-white p-3",
        invalid ? "border-red-400" : "border-slate-300",
      )}
    >
      <div className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-md bg-slate-100">
        {shown ? (
          <img src={shown} alt="" className="size-full object-contain" />
        ) : (
          <ImageUp aria-hidden className="size-6 text-slate-400" />
        )}
      </div>
      <div className="min-w-0">
        <label
          htmlFor={id}
          className="cursor-pointer text-sm font-medium text-slate-900 underline decoration-brand decoration-2 underline-offset-4 hover:text-brand-dark"
        >
          {shown
            ? isEdit && !preview
              ? "Replace image"
              : "Choose another"
            : "Choose image"}
        </label>
        <input
          id={id}
          type="file"
          className="sr-only"
          accept={field.accept ?? "image/jpeg,image/png,image/webp"}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          onChange={(e) => {
            const file = e.target.files?.[0] ?? null;
            setPreview(file ? URL.createObjectURL(file) : null);
            setFileName(file?.name ?? "");
            onChange(file);
          }}
        />
        {fileName && (
          <p className="mt-1 truncate text-xs text-slate-500">{fileName}</p>
        )}
      </div>
    </div>
  );
}
