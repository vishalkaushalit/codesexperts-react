import ResourceList from "../../../components/admin/crud/ResourceList";
import config from "./config";

export { config };
export { default as Add } from "./add";
export { default as Edit } from "./edit";

export function List() {
  return <ResourceList config={config} />;
}
