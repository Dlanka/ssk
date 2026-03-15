"use client";

import React, { useCallback } from "react";
import type { Editor } from "@tiptap/core";
import Icon from "@/components/ui/Icon";
import { richTextEditor } from "./rich-text-editor.tv";
import { cn } from "tailwind-variants";

const styles = richTextEditor();

type IconName = keyof typeof import("@/utils/icons").icons;

function TableToolbarButton({
  editor,
  onClick,
  canRun,
  icon,
  title,
}: {
  editor: Editor;
  onClick: () => void;
  canRun?: boolean;
  icon: IconName;
  title: string;
}) {
  const disabled = canRun === false;
  return (
    <button
      type="button"
      onClick={() => {
        editor.chain().focus();
        onClick();
      }}
      disabled={disabled}
      className={cn(
        styles.toolbarButton(),
        disabled ? " opacity-50 cursor-not-allowed" : "",
        "flex-row gap-1"
      )}
      title={title}
      aria-label={title}
    >
      <Icon name={icon} size={16} className="shrink-0" />
      <span className="text-xs font-normal leading-tight">{title}</span>
    </button>
  );
}

function Separator() {
  return <div className={styles.toolbarSeparator()} aria-hidden />;
}

/** Table toolbar row content (no BubbleMenu). Render inside main toolbar when cursor is in table. */
export function TableToolbarRow({ editor }: { editor: Editor }) {
  const handleSetCellAttribute = useCallback(() => {
    const attr = window.prompt(
      "Cell attribute (e.g. backgroundColor, colspan)",
      "backgroundColor"
    );
    if (!attr) return;
    const value = window.prompt("Value (e.g. #f0f0f0 or number)", "");
    if (value === null) return;
    editor
      .chain()
      .focus()
      .setCellAttribute(attr, value === "" ? null : value)
      .run();
  }, [editor]);

  return (
    <>
      <TableToolbarButton
        editor={editor}
        onClick={() => editor.chain().focus().addColumnBefore().run()}
        canRun={editor.can().addColumnBefore()}
        icon="chevron-left"
        title="Add column before"
      />
      <TableToolbarButton
        editor={editor}
        onClick={() => editor.chain().focus().addColumnAfter().run()}
        canRun={editor.can().addColumnAfter()}
        icon="chevron-right"
        title="Add column after"
      />
      <TableToolbarButton
        editor={editor}
        onClick={() => editor.chain().focus().deleteColumn().run()}
        canRun={editor.can().deleteColumn()}
        icon="trash"
        title="Delete column"
      />
      <Separator />
      <TableToolbarButton
        editor={editor}
        onClick={() => editor.chain().focus().addRowBefore().run()}
        canRun={editor.can().addRowBefore()}
        icon="chevron-up"
        title="Add row before"
      />
      <TableToolbarButton
        editor={editor}
        onClick={() => editor.chain().focus().addRowAfter().run()}
        canRun={editor.can().addRowAfter()}
        icon="chevron-down"
        title="Add row after"
      />
      <TableToolbarButton
        editor={editor}
        onClick={() => editor.chain().focus().deleteRow().run()}
        canRun={editor.can().deleteRow()}
        icon="trash"
        title="Delete row"
      />
      <Separator />
      <TableToolbarButton
        editor={editor}
        onClick={() => editor.chain().focus().deleteTable().run()}
        canRun={editor.can().deleteTable()}
        icon="table"
        title="Delete table"
      />
      <Separator />
      <TableToolbarButton
        editor={editor}
        onClick={() => editor.chain().focus().mergeCells().run()}
        canRun={editor.can().mergeCells()}
        icon="table-cells-merge"
        title="Merge cells"
      />
      <TableToolbarButton
        editor={editor}
        onClick={() => editor.chain().focus().splitCell().run()}
        canRun={editor.can().splitCell()}
        icon="table-cells-split"
        title="Split cell"
      />
      <TableToolbarButton
        editor={editor}
        onClick={() => editor.chain().focus().mergeOrSplit().run()}
        canRun={editor.can().mergeOrSplit()}
        icon="table-cells-merge"
        title="Merge or split"
      />
      <Separator />
      <TableToolbarButton
        editor={editor}
        onClick={() => editor.chain().focus().toggleHeaderColumn().run()}
        canRun={editor.can().toggleHeaderColumn()}
        icon="columns-2"
        title="Toggle header column"
      />
      <TableToolbarButton
        editor={editor}
        onClick={() => editor.chain().focus().toggleHeaderRow().run()}
        canRun={editor.can().toggleHeaderRow()}
        icon="rows-2"
        title="Toggle header row"
      />
      <TableToolbarButton
        editor={editor}
        onClick={() => editor.chain().focus().toggleHeaderCell().run()}
        canRun={editor.can().toggleHeaderCell()}
        icon="heading-1"
        title="Toggle header cell"
      />
      {/* <Separator />
      <TableToolbarButton
        editor={editor}
        onClick={handleSetCellAttribute}
        canRun={true}
        icon="table-properties"
        title="Set cell attribute"
      /> */}
      {/* <TableToolbarButton
        editor={editor}
        onClick={() => editor.chain().focus().fixTables().run()}
        canRun={editor.can().fixTables()}
        icon="wrench"
        title="Fix tables"
      /> */}
    </>
  );
}
