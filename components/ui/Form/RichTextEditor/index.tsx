"use client";

import React, { useCallback, useEffect, useMemo } from "react";
import { useEditor, useEditorState, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import {
  Table,
  TableRow,
  TableCell,
  TableHeader,
} from "@tiptap/extension-table";
import Placeholder from "@tiptap/extension-placeholder";
import { VariantProps } from "@/utils/tv";
import { Bookmark } from "./extensions/Bookmark";
import Icon from "@/components/ui/Icon";
import { richTextEditor } from "./rich-text-editor.tv";
import { TableToolbarRow } from "./TableToolbar";

const styles = richTextEditor();

type RichTextEditorVariants = VariantProps<typeof richTextEditor>;

export interface RichTextEditorProps extends RichTextEditorVariants {
  /** Controlled content (HTML string) */
  value?: string;
  /** Called when content changes (HTML string) */
  onChange?: (html: string) => void;
  /** Placeholder when empty */
  placeholder?: string;
  /** Disable editor */
  disabled?: boolean;
  /** Optional class for root */
  className?: string;
  /** Min height of content area in pixels */
  minHeight?: number;
}

function ToolbarButton({
  onClick,
  active,
  disabled,
  icon,
  label,
}: {
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  icon: keyof typeof import("@/utils/icons").icons;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={styles.toolbarButton() + (active ? " bg-neutral-variant-100 text-neutral-800" : "")}
      aria-label={label}
    >
      <Icon name={icon} size={20} className="shrink-0" />
      <span className="text-[11px] font-normal leading-tight">{label}</span>
    </button>
  );
}

export default function RichTextEditor({
  value = "",
  onChange,
  placeholder = "Write something…",
  disabled = false,
  className,
  minHeight = 200,
}: RichTextEditorProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: false,
      }),
      Image.configure({
        inline: false,
        allowBase64: true,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { target: "_blank", rel: "noopener" },
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
      Bookmark,
      Placeholder.configure({ placeholder }),
    ],
    content: value,
    editable: !disabled,
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },
    editorProps: {
      attributes: {
        "data-placeholder": placeholder,
      },
    },
  });

  // Sync controlled value when it changes from outside
  useEffect(() => {
    if (!editor || value === undefined) return;
    const current = editor.getHTML();
    if (value !== current) {
      editor.commands.setContent(value, false);
    }
  }, [value, editor]);

  const setLink = useCallback(() => {
    if (!editor) return;
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("URL", previousUrl || "https://");
    if (url) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  }, [editor]);

  const addImage = useCallback(() => {
    if (!editor) return;
    const url = window.prompt("Image URL (or leave empty to cancel)");
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  }, [editor]);

  const insertTable = useCallback(() => {
    if (!editor) return;
    editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
  }, [editor]);

  const historyState = useEditorState({
    editor,
    selector: (ctx) => ({
      canUndo: ctx.editor?.can().undo() ?? false,
      canRedo: ctx.editor?.can().redo() ?? false,
    }),
    equalityFn: (a, b) =>
      a === b || (a != null && b != null && a.canUndo === b.canUndo && a.canRedo === b.canRedo),
  });
  const canUndo = historyState?.canUndo ?? false;
  const canRedo = historyState?.canRedo ?? false;

  const toolbarButtons = useMemo(() => {
    if (!editor) return null;
    return (
      <>
        <ToolbarButton
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!canUndo}
          icon="undo-2"
          label="Undo"
        />
        <ToolbarButton
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!canRedo}
          icon="redo-2"
          label="Redo"
        />
        <div className={styles.toolbarSeparator()} aria-hidden />
        <ToolbarButton onClick={addImage} icon="image" label="Image" />
        <ToolbarButton onClick={insertTable} icon="table" label="Table" />
        <ToolbarButton
          onClick={setLink}
          active={editor.isActive("link")}
          icon="link"
          label="Link"
        />
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBookmark().run()}
          active={editor.isActive("bookmark")}
          icon="bookmark"
          label="Bookmark"
        />
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editor.isActive("bulletList")}
          icon="list"
          label="Bullet List"
        />
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          active={editor.isActive("orderedList")}
          icon="list-ordered"
          label="Number List"
        />
      </>
    );
  }, [editor, canUndo, canRedo, addImage, insertTable, setLink]);

  const isInTable = useEditorState({
    editor,
    selector: (ctx) => ctx.editor?.isActive("table") ?? false,
    equalityFn: (a, b) => a === b,
  });

  return (
    <div className={styles.root({ disabled }) + (className ? ` ${className}` : "")}>
      <div className="flex flex-col border-b border-neutral-variant-200">
        <div className={styles.toolbar()}>{toolbarButtons}</div>
        {editor && isInTable && (
          <div className={styles.toolbarTableRow()}>
            <TableToolbarRow editor={editor} />
          </div>
        )}
      </div>
      <div className={styles.contentWrapper()} style={{ minHeight }}>
        <EditorContent
          editor={editor}
          className={styles.editor()}
        />
      </div>
    </div>
  );
}
