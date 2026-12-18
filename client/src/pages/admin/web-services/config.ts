import { Globe } from "lucide-react";
import {
  type ResourceConfig,
  IMAGE_HINT,
} from "../../../components/admin/crud/resource";

const config: ResourceConfig = {
  resource: "web-services",
  title: "Website Services",
  singular: "Website Service",
  icon: Globe,
  columns: [
    { key: "image", label: "Image", type: "image" },
    { key: "heading", label: "Heading", type: "html" },
    { key: "description", label: "Description", type: "html" },
  ],
  fields: [
    {
      name: "image",
      label: "Icon / image",
      type: "image",
      required: true,
      hint: IMAGE_HINT,
      full: true,
    },
    { name: "heading", label: "Heading", required: true, full: true },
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
