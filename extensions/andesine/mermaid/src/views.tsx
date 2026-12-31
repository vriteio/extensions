import { defineViews } from "@andesine/extensions/solid";
import { MermaidView } from "./frontend/mermaid-view";

// The frontend entry: the views that andesine.config.ts names with `View.<name>`.
const views = defineViews({ MermaidView });

export type Views = typeof views;
export default views;
