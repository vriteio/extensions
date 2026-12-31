import { defineBuild, defineExtension, viewRefs } from "@andesine/extensions";
// Only the views' types: they run in the frontend, from src/views.tsx.
import type { Views } from "./src/views";

const View = viewRefs<Views>();

export default defineExtension({
  name: "andesine/mermaid",
  version: "0.1.0",
  displayName: "Mermaid",
  description: "Draws Mermaid diagrams, such as flowcharts and sequence diagrams, in the editor.",
  icon: "i-mermaid:logo?bg",
  apiVersion: 1,
  permissions: [],
  elementViews: [
    {
      id: "mermaid",
      element: "Mermaid",
      view: View.MermaidView,
      name: "Mermaid diagram",
      description: "A diagram drawn from Mermaid code",
      icon: "i-lucide:workflow",
      content: true,
      structure: [{ block: "codeBlock", attrs: { language: "mermaid" } }]
    }
  ]
});

// `i-mermaid:<file>` icons are the SVG files of ./icons.
export const build = defineBuild({ icons: { mermaid: "icons" } });
