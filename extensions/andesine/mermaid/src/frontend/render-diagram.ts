import { render } from "pele";

interface RenderedDiagram {
  src?: string;
  error?: string;
}

const MAX_SVG_LENGTH = 150_000;
// Below the app's 256 KB message limit: a larger message stops the extension.
const MAX_URL_LENGTH = 200_100;
// The parser repeats a wrong line, and the app stops an extension with too much code in an error.
const MAX_ERROR_LENGTH = 1000;

const toDataURL = (svg: string): string => {
  const bytes = new TextEncoder().encode(svg);
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join("");

  return `data:image/svg+xml;base64,${btoa(binary)}`;
};

export const renderDiagram = (code: string): RenderedDiagram => {
  if (!code.trim()) return {};

  try {
    const src = toDataURL(render(code, { outputLimit: MAX_SVG_LENGTH }).svg);

    return src.length > MAX_URL_LENGTH ? { error: "The diagram is too large." } : { src };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    return { error: message.slice(0, MAX_ERROR_LENGTH) };
  }
};
