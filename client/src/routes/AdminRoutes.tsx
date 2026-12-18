import { Navigate, Route, Routes } from "react-router-dom";
import { adminSections } from "../config/adminResources";
import AdminLayout from "../layouts/AdminLayout";
import Dashboard from "../pages/admin/dashboard";
import Login from "../pages/admin/login";
import Profile from "../pages/admin/profile";
import Settings from "../pages/admin/settings";
import ProtectedRoute from "./ProtectedRoute";

const resources = adminSections.flatMap((section) => section.items);

export default function AdminRoutes() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="settings" element={<Settings />} />
          <Route path="profile" element={<Profile />} />

          {resources.map(({ config, List, Add, Edit }) => (
            <Route key={config.resource} path={config.resource}>
              <Route index element={<List />} />
              <Route path="new" element={<Add />} />
              <Route path=":id/edit" element={<Edit />} />
            </Route>
          ))}

          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Route>
    </Routes>
  );
}
