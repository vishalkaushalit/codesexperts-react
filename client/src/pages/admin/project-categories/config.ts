import { FolderTree } from "lucide-react";
import {
  type ResourceConfig,
  createdAt,
} from "../../../components/admin/crud/resource";

const config: ResourceConfig = {
  resource: "project-categories",
  title: "Project Categories",
  singular: "Category",
  icon: FolderTree,
  columns: [{ key: "category_name", label: "Category" }, createdAt],
  fields: [{ name: "category_name", label: "Category name", required: true }],
};

export default config;
