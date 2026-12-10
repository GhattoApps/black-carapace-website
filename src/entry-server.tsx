import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { buildHeadTags, type SeoOptions } from "@/lib/seo";
import { publicRoutes } from "@/lib/routes";
import { App } from "./App";

export { canonicalOrigin } from "@/lib/seo";

export const routeInventory = publicRoutes.map(({ path, lastmod }) => ({ path, lastmod }));

export function render(url: string, options: SeoOptions) {
  const html = renderToString(
    <StrictMode><StaticRouter location={url}><App /></StaticRouter></StrictMode>,
  );
  return { html, head: buildHeadTags(url, options) };
}
