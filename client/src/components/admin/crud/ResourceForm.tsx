import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useApi from "../../../hooks/useApi";
import { api, firstErrors } from "../../../services/api";
import type { Row } from "../../../types/models";
import { cn } from "../../../utils/helpers";
import FormField from "../FormField";
import PageHeader from "../PageHeader";
import { Button, ButtonLink, Card, LoadingBlock, type Flash } from "../ui";
import type { Field, ResourceConfig } from "./resource";

type Values = Record<string, unknown>;

function formData(fields: Field[], values: Values) {
  const body = new FormData();
  for (const { name, type } of fields) {
    const value = values[name];
    if (type === "image") {
      if (value instanceof File) body.append(name, value);
    } else if (type === "checkbox") {
      body.append(name, value ? "1" : "0");
    } else if (type === "multiselect") {
      for (const id of Array.isArray(value) ? value : [value]) {
        if (id != null) body.append(name, String(id));
      }
    } else {
      body.append(name, String(value ?? ""));
    }
  }
  return body;
}

export function EditResource({ config }: { config: ResourceConfig }) {
  const { id } = useParams();
  const { data, error, loading } = useApi<{ data: Row }>(
    `/admin/${config.resource}/${id}`,
  );

  if (loading) return <LoadingBlock />;
  if (error || !data) {
    return (
      <>
        <PageHeader title={`Edit ${config.singular.toLowerCase()}`} />
        <p className="text-sm text-red-600">
          {error?.message ?? "Record not found."}
        </p>
      </>
    );
  }
  return <ResourceForm key={data.data.id} config={config} record={data.data} />;
}

export default function ResourceForm({
  config,
  record,
}: {
  config: ResourceConfig;
  record?: Row;
}) {
  const { resource, fields, singular, title } = config;
  const path = `/admin/${resource}`;
  const isEdit = Boolean(record);
  const navigate = useNavigate();
  const [values, setValues] = useState<Values>(record ?? config.defaults ?? {});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [flash, setFlash] = useState<Flash | null>(null);
  const [saving, setSaving] = useState(false);

  function change(name: string, value: unknown) {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setErrors({});
    setFlash(null);

    try {
      const body = formData(fields, values);
      if (record) await api.put(`${path}/${record.id}`, body);
      else await api.post(path, body);
      const message = `${singular} ${isEdit ? "updated" : "added"}.`;
      navigate(path, { state: { flash: { type: "success", message } } });
    } catch (err) {
      const fieldErrors = firstErrors(err);
      setErrors(fieldErrors);
      setFlash({
        type: "error",
        message: Object.keys(fieldErrors).length
          ? "Please fix the highlighted fields."
          : (err as Error).message,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <Link
        to={path}
        className="mb-3 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft aria-hidden className="size-4" /> {title}
      </Link>
      <PageHeader
        title={`${isEdit ? "Edit" : "Add"} ${singular.toLowerCase()}`}
        flash={flash}
      />
      <Card>
        <form onSubmit={submit} noValidate>
          <div className="grid gap-x-6 gap-y-5 p-5 sm:p-6 md:grid-cols-2">
            {fields.map((field) => (
              <div
                key={field.name}
                className={cn(
                  (field.full || field.type === "richtext") && "md:col-span-2",
                )}
              >
                <FormField
                  field={field}
                  value={
                    field.type === "image"
                      ? record?.[field.name]
                      : values[field.name]
                  }
                  onChange={(value) => change(field.name, value)}
                  error={errors[field.name]}
                  isEdit={isEdit}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50/60 px-5 py-4 sm:px-6">
            <ButtonLink to={path} variant="secondary">
              Cancel
            </ButtonLink>
            <Button type="submit" disabled={saving}>
              {saving
                ? "Saving…"
                : isEdit
                  ? "Save changes"
                  : `Add ${singular.toLowerCase()}`}
            </Button>
          </div>
        </form>
      </Card>
    </>
  );
}
