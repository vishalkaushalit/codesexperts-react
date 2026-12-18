import { LayoutTemplate } from "lucide-react";
import {
  type ResourceConfig,
  createdAt,
  IMAGE_HINT,
} from "../../../components/admin/crud/resource";

const config: ResourceConfig = {
  resource: "logo-slider",
  title: "Logo Slider",
  singular: "Logo",
  icon: LayoutTemplate,
  columns: [
    { key: "image", label: "Logo", type: "image" },
    { key: "heading", label: "Heading" },
    { key: "direction", label: "Direction" },
    createdAt,
  ],
  fields: [
    {
      name: "image",
      label: "Logo",
      type: "image",
      required: true,
      hint: IMAGE_HINT,
      full: true,
    },
    {
      name: "heading",
      label: "Heading",
      required: true,
      hint: "Client name, shown as the logo tooltip.",
    },
    {
      name: "direction",
      label: "Scroll direction",
      type: "select",
      required: true,
      options: [
        ["left", "Left (top row)"],
        ["right", "Right (bottom row)"],
      ],
    },
  ],
};

export default config;
