import { Briefcase } from "lucide-react";
import {
  type ResourceConfig,
  IMAGE_HINT,
} from "../../../components/admin/crud/resource";

const config: ResourceConfig = {
  resource: "services",
  title: "Services",
  singular: "Service",
  icon: Briefcase,
  columns: [
    { key: "image", label: "Image", type: "image" },
    { key: "heading", label: "Heading" },
    { key: "slug", label: "Slug" },
    { key: "description", label: "Description", type: "html" },
  ],
  fields: [
    {
      name: "image",
      label: "Image",
      type: "image",
      required: true,
      hint: `${IMAGE_HINT} Recommended 360×240px.`,
      full: true,
    },
    { name: "heading", label: "Heading", required: true },
    {
      name: "slug",
      label: "Slug",
      required: true,
      placeholder: "web-development",
      hint: "Page address: /services/<slug>. Lowercase letters, numbers and dashes.",
    },
    {
      name: "description",
      label: "Description",
      type: "richtext",
      required: true,
      full: true,
    },
  ],
};

export default config;
