import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { UploadManager } from "~/components/uploads/upload-manager";
import { UploadsTable } from "~/components/uploads/uploads-table";

const RessizableContainer = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="p-3 inset-0 w-full h-full bg-card flex items-start justify-start border-2 border-border rounded-xl shadow-lg">
      {children}
    </div>
  );
};

const Uploads = () => {
  return (
    <div className="p-2">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-foreground">File Uploads</h1>
        <p className="text-muted-foreground">
          Upload files and view their results
        </p>
      </div>
      <div className="bg-muted/30 rounded-2xl p-3 border-2 border-muted/50 shadow-inner">
        <ResizablePanelGroup
          direction="horizontal"
          className="h-[calc(100vh-8rem)]"
        >
          <ResizablePanel defaultSize={25} minSize={20}>
            <RessizableContainer>
              <div className="w-full">
                <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                  New Upload
                </h2>
                <UploadManager />
              </div>
            </RessizableContainer>
          </ResizablePanel>
          <ResizableHandle className="w-2 bg-primary/20 hover:bg-primary/70 transition-colors rounded-lg mx-1 shadow-sm" />
          <ResizablePanel minSize={20}>
            <RessizableContainer>
              <div className="w-full">
                <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                  Upload History
                </h2>
                <UploadsTable />
              </div>
            </RessizableContainer>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
};

export default Uploads;
