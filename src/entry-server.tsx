import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { buildHeadTags } from "@/lib/seo";
import { App } from "./App";

export { siteConfig } from "@/lib/config";

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  const head = buildHeadTags(url);
  return { html, head };
}
