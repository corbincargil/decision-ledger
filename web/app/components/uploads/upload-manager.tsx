import { Input } from "../ui/input";
import { Upload as UploadIcon } from "lucide-react";

export const UploadManager = () => {
  return (
    <div className="relative h-full">
      <div
        className={`
                border-2 border-dashed rounded-xl p-4 sm:p-6 text-center cursor-pointer transition-all duration-300
                border-primary/30 hover:border-primary/60 hover:bg-primary/5
                bg-gradient-to-br from-background to-muted/20
                shadow-sm hover:shadow-md hover:scale-[1.02]
                group h-full flex flex-col items-center justify-center
              `}
        onDrop={() => {}}
        onClick={() => document.getElementById("file-input")?.click()}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
            <UploadIcon className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
          </div>
          <div className="space-y-1">
            <p className="text-base font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
              Select file
            </p>
            <p className="text-sm text-muted-foreground">
              Upload a CSV for processing
            </p>
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <div className="w-1 h-1 bg-primary/40 rounded-full"></div>
              <span>Drag & drop or click to browse</span>
              <div className="w-1 h-1 bg-primary/40 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
      <Input
        id="file-input"
        type="file"
        accept="text/csv"
        multiple
        onChange={() => {}}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
    </div>
  );
};
