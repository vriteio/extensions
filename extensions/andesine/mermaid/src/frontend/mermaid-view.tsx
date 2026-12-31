import clsx from "clsx";
import {
  Block,
  BlockArea,
  Box,
  Button,
  Callout,
  CodeBlock,
  ContentSlot,
  Figure,
  IconButton,
  useEditor,
  type ElementTemplateProps
} from "@andesine/extensions/solid";
import { renderDiagram } from "./render-diagram";
import { createEffect, createMemo, createSignal, Show } from "solid-js";

const EXAMPLE = "flowchart TD\n  A[Start] --> B[End]";
// Images can't read the app's theme: dark mode inverts them, and the blend hides their background.
const DARK_IMAGE_CLASS = "dark:invert dark:hue-rotate-180 dark:mix-blend-screen";

/** `<Mermaid>`: the diagram of its code block, which drags the element, and the code below it. */
export const MermaidView = (props: ElementTemplateProps<Record<string, never>>) => {
  const editor = useEditor();
  const [open, setOpen] = createSignal(false);
  const codeBlock = createMemo(() => props.children.find(({ type }) => type === "codeBlock"));
  const code = createMemo(() => codeBlock()?.code ?? "");
  // The last valid diagram stays while the code has an error, e.g. while typing.
  const diagram = createMemo<ReturnType<typeof renderDiagram>>((previous) => {
    const next = renderDiagram(code());

    return next.error ? { ...next, src: previous.src } : next;
  }, {});
  const canClose = () => Boolean(diagram().src) && !diagram().error;

  const addCode = () => {
    return editor.append({
      type: "codeBlock",
      content: [{ type: "text", text: EXAMPLE }]
    });
  };

  createEffect(() => {
    if (codeBlock()?.hasSelection) setOpen(true);
  });

  return (
    <Box
      padding="none"
      class={clsx(
        "relative my-2 overflow-clip rounded-xl border border-base-200 bg-base-0",
        props.dragged && "opacity-50"
      )}
    >
      <BlockArea block={props.key} draggable menu selectable>
        <Box padding="none" class="min-h-10 cursor-grab active:cursor-grabbing">
          <Show when={diagram().src}>
            {(src) => (
              // The press goes to the area, not to the image, which the browser would drag.
              <Box
                padding="none"
                class={clsx("pointer-events-none flex justify-center p-4", DARK_IMAGE_CLASS)}
              >
                <Figure src={src()} alt="Mermaid diagram" />
              </Box>
            )}
          </Show>
          <Show when={diagram().error}>
            {(error) => (
              // The callout's background fills its own round corners; the top ones follow the card's.
              <Box padding="none" class="p-1">
                <Box padding="none" class="rounded-b rounded-t-lg bg-base-100">
                  <Callout tone="danger">
                    <CodeBlock code={error()} log />
                  </Callout>
                </Box>
              </Box>
            )}
          </Show>
          <Show when={!codeBlock()}>
            <Box padding="none" class="p-4">
              <Button icon="i-lucide:plus" onClick={addCode}>
                Add diagram
              </Button>
            </Box>
          </Show>
        </Box>
      </BlockArea>
      <Show when={canClose()}>
        <Box padding="none" class="absolute right-1 top-1">
          <IconButton
            icon="i-lucide:code"
            label={open() ? "Hide code" : "Show code"}
            onClick={() => setOpen(!open())}
          />
        </Box>
      </Show>
      <Show when={open() || !canClose()}>
        <Box padding="none" class="rounded-none border-t border-base-200">
          <ContentSlot class="p-4" placeholder="Add a code block with Mermaid code">
            <Block type="codeBlock">{() => ({ plain: true })}</Block>
          </ContentSlot>
        </Box>
      </Show>
    </Box>
  );
};
