import { Route, Routes } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { publicRoutes } from "@/lib/routes";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function App() {
  return <Layout><Routes>
    {publicRoutes.map(({ path, element }) => <Route key={path} path={path} element={element} />)}
    <Route path="*" element={<NotFoundPage />} />
  </Routes></Layout>;
}
