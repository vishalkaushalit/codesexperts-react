import { Pencil, Trash2 } from "lucide-react";
import type { Row } from "../../../types/models";
import {
  formatDate,
  stripTags,
  truncate,
  uploadUrl,
} from "../../../utils/helpers";
import { Badge, Button, ButtonLink } from "../ui";
import type { Column, ResourceConfig } from "./resource";

function Cell({ column, row }: { column: Column; row: Row }) {
  const value = row[column.key];
  switch (column.type) {
    case "image":
      return value ? (
        <img
          src={uploadUrl(String(value))}
          alt=""
          className="size-14 rounded-md bg-slate-100 object-contain ring-1 ring-slate-200"
          loading="lazy"
        />
      ) : (
        <span className="text-slate-400">—</span>
      );
    case "date":
      return (
        <span className="whitespace-nowrap text-slate-500">
          {formatDate(value)}
        </span>
      );
    case "boolean":
      return value ? (
        <Badge tone="green">Active</Badge>
      ) : (
        <Badge>Inactive</Badge>
      );
    case "html":
      return (
        <span className="text-slate-600">{truncate(stripTags(value), 90)}</span>
      );
    default: {
      const text = Array.isArray(value)
        ? value.join(", ")
        : String(value ?? "");
      return column.wrap ? (
        <span className="block max-w-md min-w-56 whitespace-pre-wrap text-slate-700">
          {text}
        </span>
      ) : (
        <span className="text-slate-900">{truncate(text, 60)}</span>
      );
    }
  }
}

interface Props {
  config: ResourceConfig;
  rows: Row[];
  offset: number;
  deleting: number | null;
  onDelete: (row: Row) => void;
}

export default function ResourceTable({
  config,
  rows,
  offset,
  deleting,
  onDelete,
}: Props) {
  const { columns, resource } = config;
  return (
    <table className="w-full text-left text-sm">
      <thead className="border-b border-slate-200 bg-slate-50 text-xs font-medium tracking-wide text-slate-500 uppercase">
        <tr>
          <th scope="col" className="w-12 px-4 py-3">
            #
          </th>
          {columns.map((c) => (
            <th key={c.key} scope="col" className="px-4 py-3">
              {c.label}
            </th>
          ))}
          <th scope="col" className="px-4 py-3 text-right">
            <span className="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {rows.map((row, i) => (
          <tr key={row.id} className="align-middle hover:bg-slate-50/60">
            <td className="px-4 py-3 text-slate-400 tabular-nums">
              {offset + i + 1}
            </td>
            {columns.map((c) => (
              <td key={c.key} className="px-4 py-3">
                <Cell column={c} row={row} />
              </td>
            ))}
            <td className="px-4 py-3">
              <div className="flex justify-end gap-2">
                <ButtonLink
                  to={`/admin/${resource}/${row.id}/edit`}
                  variant="secondary"
                  size="sm"
                >
                  <Pencil aria-hidden className="size-3.5" /> Edit
                </ButtonLink>
                <Button
                  variant="danger"
                  size="sm"
                  disabled={deleting === row.id}
                  onClick={() => onDelete(row)}
                >
                  <Trash2 aria-hidden className="size-3.5" />{" "}
                  {deleting === row.id ? "Deleting…" : "Delete"}
                </Button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
