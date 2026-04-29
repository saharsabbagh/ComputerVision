import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "../lib/utils";

interface UploadDropzoneProps {
  title: string;
  subtitle: string;
  accept: string;
  multiple?: boolean;
  onFiles: (files: File[]) => void;
}

export function UploadDropzone({ title, subtitle, accept, multiple = false, onFiles }: UploadDropzoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleFiles(fileList: FileList | null) {
    if (!fileList?.length) return;
    onFiles(Array.from(fileList));
  }

  return (
    <div
      onDragEnter={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={(event) => {
        event.preventDefault();
        setIsDragging(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        setIsDragging(false);
        handleFiles(event.dataTransfer.files);
      }}
      className={cn(
        "group relative flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed p-8 text-center transition-all duration-300",
        isDragging
          ? "border-rv-primary bg-rv-primary/10 shadow-glow"
          : "border-rv-border bg-rv-elevated/40 hover:border-rv-primary/70 hover:bg-rv-primary/5",
      )}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") inputRef.current?.click();
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="sr-only"
        onChange={(event) => handleFiles(event.target.files)}
      />
      <div className="mb-5 rounded-3xl border border-rv-primary/30 bg-rv-primary/15 p-5 text-rv-primary transition-transform group-hover:-translate-y-1">
        <UploadCloud className="h-10 w-10" />
      </div>
      <h2 className="text-xl font-semibold text-rv-text">{title}</h2>
      <p className="mt-2 max-w-lg text-sm text-rv-muted">{subtitle}</p>
      <Button className="mt-6" type="button">
        Browse Files
      </Button>
    </div>
  );
}
