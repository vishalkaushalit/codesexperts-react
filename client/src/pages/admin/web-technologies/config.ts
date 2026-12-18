import { Cpu } from "lucide-react";
import {
  type ResourceConfig,
  createdAt,
} from "../../../components/admin/crud/resource";

const config: ResourceConfig = {
  resource: "web-technologies",
  title: "Website Technology",
  singular: "Technology",
  icon: Cpu,
  columns: [
    { key: "image", label: "Icon", type: "image" },
    { key: "heading", label: "Name" },
    createdAt,
  ],
  fields: [
    {
      name: "image",
      label: "Icon",
      type: "image",
      required: true,
      accept: "image/jpeg,image/png,image/webp,image/svg+xml",
      hint: "JPG, PNG, WebP or SVG, up to 4 MB.",
      full: true,
    },
    { name: "heading", label: "Name", required: true },
  ],
};

export default config;
