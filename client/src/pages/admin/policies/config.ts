import { FileText } from "lucide-react";
import {
  type ResourceConfig,
  createdAt,
} from "../../../components/admin/crud/resource";

const config: ResourceConfig = {
  resource: "policies",
  title: "Policies",
  singular: "Policy",
  icon: FileText,
  columns: [
    { key: "name", label: "Name" },
    { key: "description", label: "Content", type: "html" },
    createdAt,
  ],
  fields: [
    { name: "name", label: "Name", required: true, full: true },
    {
      name: "description",
      label: "Content",
      type: "richtext",
      required: true,
      full: true,
      hint: "Policy #1 is shown on the Privacy Policy page.",
    },
  ],
};

export default config;
