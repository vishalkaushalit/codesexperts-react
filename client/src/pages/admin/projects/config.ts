import { Images } from "lucide-react";
import {
  type ResourceConfig,
  createdAt,
  IMAGE_HINT,
} from "../../../components/admin/crud/resource";

const config: ResourceConfig = {
  resource: "projects",
  title: "Projects",
  singular: "Project",
  icon: Images,
  columns: [
    { key: "image", label: "Image", type: "image" },
    { key: "heading", label: "Heading" },
    { key: "category_names", label: "Categories", wrap: true },
    createdAt,
  ],
  fields: [
    {
      name: "image",
      label: "Screenshot",
      type: "image",
      required: true,
      hint: `${IMAGE_HINT} Use a full-page screenshot; it scrolls on hover.`,
      full: true,
    },
    { name: "heading", label: "Project name", required: true },
    {
      name: "category",
      label: "Categories",
      type: "multiselect",
      required: true,
      optionsFrom: {
        resource: "project-categories",
        value: "id",
        label: "category_name",
      },
    },
  ],
};

export default config;
