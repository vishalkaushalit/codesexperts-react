import type { LucideIcon } from "lucide-react";

export type ColumnType = "text" | "html" | "image" | "date" | "boolean";
export type FieldType =
  | "text"
  | "textarea"
  | "richtext"
  | "image"
  | "select"
  | "multiselect"
  | "url"
  | "checkbox";

export interface Column {
  key: string;
  label: string;
  type?: ColumnType;
  /** Show the full text instead of truncating it. */
  wrap?: boolean;
}

export interface Field {
  name: string;
  label: string;
  type?: FieldType;
  required?: boolean;
  placeholder?: string;
  hint?: string;
  /** Show a live character counter with this limit. */
  max?: number;
  rows?: number;
  /** Accepted file types for image fields. */
  accept?: string;
  /** Static <select> options as [value, label]. */
  options?: Array<[string, string]>;
  /** Load <select> options from another resource. */
  optionsFrom?: { resource: string; value: string; label: string };
  /** Autocomplete suggestions for text inputs. */
  suggestions?: string[];
  /** Take the full form width on large screens. */
  full?: boolean;
}

export interface ResourceConfig {
  resource: string;
  title: string;
  singular: string;
  icon: LucideIcon;
  columns: Column[];
  fields: Field[];
  defaults?: Record<string, unknown>;
  searchable?: boolean;
}

export const createdAt: Column = {
  key: "created_at",
  label: "Created",
  type: "date",
};

export const IMAGE_HINT = "JPG, PNG or WebP, up to 4 MB.";
