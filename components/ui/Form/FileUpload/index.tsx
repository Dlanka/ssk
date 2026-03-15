"use client";

import React, { useRef, useCallback, useState } from "react";
import { VariantProps } from "@/utils/tv";
import Icon from "@/components/ui/Icon";
import { fileUpload } from "./file-upload.tv";

const styles = fileUpload();

type FileUploadVariants = VariantProps<typeof fileUpload>;

export interface FileWithBase64 {
  file: File;
  base64: string;
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export interface FileUploadProps extends FileUploadVariants {
  /** Accepted MIME types or extensions (e.g. "image/svg+xml,image/png,image/jpeg,image/gif") */
  accept?: string;
  /** Human-readable format hint (e.g. "SVG, PNG, JPG, GIF") */
  formatHint?: string;
  /** Dimension hint (e.g. "800px x 800px") */
  dimensionHint?: string;
  /** Called when file(s) are selected (each item includes file and base64 data URL) */
  onFiles?: (files: FileWithBase64[]) => void;
  /** Optional controlled value (file) for preview */
  value?: File | null;
  /** Allow multiple files */
  multiple?: boolean;
  disabled?: boolean;
  className?: string;
  /** Accessible label (used for input) */
  "aria-label"?: string;
}

const DEFAULT_ACCEPT = "image/svg+xml,image/png,image/jpeg,image/jpg,image/gif";
const DEFAULT_FORMAT_HINT = "SVG, PNG, JPG, GIF";
const DEFAULT_DIMENSION_HINT = "(800px x 800px)";

const FileUpload = ({
  accept = DEFAULT_ACCEPT,
  formatHint = DEFAULT_FORMAT_HINT,
  dimensionHint = DEFAULT_DIMENSION_HINT,
  onFiles,
  multiple = false,
  disabled = false,
  isDragActive,
  className,
  "aria-label": ariaLabel = "Upload file",
}: FileUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);

  const active = isDragActive ?? dragActive;

  const processFiles = useCallback(
    async (files: File[]) => {
      if (!files.length || !onFiles) return;
      const results = await Promise.all(
        files.map(async (file) => ({
          file,
          base64: await readFileAsBase64(file),
        }))
      );
      onFiles(results);
    },
    [onFiles]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files ? Array.from(e.target.files) : [];
      if (files.length) processFiles(files);
      e.target.value = "";
    },
    [processFiles]
  );

  const handleClick = useCallback(() => {
    if (disabled) return;
    inputRef.current?.click();
  }, [disabled]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (disabled) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        inputRef.current?.click();
      }
    },
    [disabled]
  );

  const handleDragEnter = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (!disabled) setDragActive(true);
    },
    [disabled]
  );

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);
      if (disabled) return;
      const files = e.dataTransfer.files
        ? Array.from(e.dataTransfer.files)
        : [];
      if (files.length) processFiles(files);
    },
    [disabled, processFiles]
  );

  return (
    <div
      role="button"
      tabIndex={disabled ? undefined : 0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={styles.root({ className, isDragActive: active, disabled })}
      aria-label={ariaLabel}
      aria-disabled={disabled}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleChange}
        className="sr-only"
        tabIndex={-1}
        aria-hidden
      />
      <span className={styles.iconWrapper()}>
        <Icon name="file-up" size={20} strokeWidth={2} />
      </span>
      <span className={styles.title()}>Click to upload</span>
      <span className={styles.hint()}>{formatHint}</span>
      <span className={styles.hint()}>{dimensionHint}</span>
    </div>
  );
};

export default FileUpload;
