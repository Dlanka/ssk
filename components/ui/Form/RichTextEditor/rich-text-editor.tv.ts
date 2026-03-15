import { tv } from "tailwind-variants";

export const richTextEditor = tv({
  slots: {
    root: "w-full rounded border border-neutral-variant-200 bg-white overflow-hidden",
    toolbar: ["flex flex-wrap items-end gap-0 bg-white px-2 py-2"].join(" "),
    toolbarTableRow: [
      "flex flex-wrap items-center gap-0 border-t border-neutral-variant-200 bg-neutral-variant-50 px-2 py-1.5",
    ].join(" "),
    toolbarButton: [
      "flex flex-col items-center justify-center gap-0.5 min-w-[52px] py-1.5 px-2 rounded",
      "text-neutral-variant-400 hover:text-neutral-800 hover:bg-neutral-variant-100",
      "transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
    ].join(" "),
    toolbarSeparator:
      "w-px self-stretch min-h-[32px] bg-neutral-variant-200 mx-1",
    contentWrapper: "min-h-[200px]",
    editor: [
      "prose prose-neutral max-w-none w-full px-4 py-3 text-neutral-900 outline-none min-h-[200px]",
      "[&_.ProseMirror]:outline-none [&_.ProseMirror]:min-h-[180px]",
      "[&_.ProseMirror_ul]:list-disc [&_.ProseMirror_ul]:pl-6 [&_.ProseMirror_ol]:list-decimal [&_.ProseMirror_ol]:pl-6 [&_.ProseMirror_li]:my-0.5",
      "[&_.ProseMirror_table]:border-collapse [&_.ProseMirror_th]:relative [&_.ProseMirror_td]:relative [&_.ProseMirror_th]:border [&_.ProseMirror_td]:border [&_.ProseMirror_th]:border-neutral-variant-200 [&_.ProseMirror_td]:border-neutral-variant-200 [&_.ProseMirror_th]:bg-neutral-variant-100 [&_.ProseMirror_th]:px-2 [&_.ProseMirror_th]:py-1.5 [&_.ProseMirror_td]:px-2 [&_.ProseMirror_td]:py-1.5",
      "[&_.ProseMirror_.tableWrapper]:relative",
      /* Tiptap table resize: handle on column boundary (right: -2px), visible on table hover */
      "[&_.ProseMirror_.tableWrapper_.column-resize-handle]:absolute [&_.ProseMirror_.tableWrapper_.column-resize-handle]:-right-[2px] [&_.ProseMirror_.tableWrapper_.column-resize-handle]:top-0 [&_.ProseMirror_.tableWrapper_.column-resize-handle]:bottom-0 [&_.ProseMirror_.tableWrapper_.column-resize-handle]:w-1 [&_.ProseMirror_.tableWrapper_.column-resize-handle]:z-20 [&_.ProseMirror_.tableWrapper_.column-resize-handle]:cursor-col-resize [&_.ProseMirror_.tableWrapper_.column-resize-handle]:opacity-0 [&_.ProseMirror_.tableWrapper_.column-resize-handle]:transition-opacity [&_.ProseMirror_.tableWrapper_.column-resize-handle]:duration-150",
      "[&_.ProseMirror_.tableWrapper:hover_.column-resize-handle]:opacity-100 [&_.ProseMirror_.tableWrapper_.column-resize-handle]:bg-primary-500/40 [&_.ProseMirror_.tableWrapper_.column-resize-handle]:pointer-events-auto",
    ].join(" "),
  },
  variants: {
    disabled: {
      true: {
        root: "opacity-60 pointer-events-none",
      },
      false: {},
    },
  },
  defaultVariants: {
    disabled: false,
  },
});
