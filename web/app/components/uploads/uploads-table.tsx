const DummyData = [
  {
    id: "550e8400-e29b-41d4-a716-446655440001",
    filename: "decisions_2024_q1.csv",
    status: "completed",
    total_count: 1250,
    processed_count: 1245,
    error_count: 5,
    started_at: "2024-01-15T09:30:00Z",
    completed_at: "2024-01-15T09:45:30Z",
    avg_latency_ms: 1200,
    model_version: "gpt-4o-mini-2025-09",
    prompt_version: "v1.2",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440003",
    filename: "strategic_decisions_2024.csv",
    status: "processing",
    total_count: 850,
    processed_count: 320,
    error_count: 0,
    started_at: "2024-01-15T14:20:00Z",
    completed_at: null,
    avg_latency_ms: 950,
    model_version: "gpt-4o-mini-2025-09",
    prompt_version: "v1.3",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440005",
    filename: "legacy_decisions.csv",
    status: "error",
    total_count: 2000,
    processed_count: 150,
    error_count: 1850,
    started_at: "2024-01-14T16:00:00Z",
    completed_at: "2024-01-15T16:05:00Z",
    avg_latency_ms: 0,
    model_version: "gpt-4o-mini-2025-09",
    prompt_version: "v1.1",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440006",
    filename: "board_decisions_2023.csv",
    status: "queued",
    total_count: 500,
    processed_count: 0,
    error_count: 0,
    started_at: null,
    completed_at: null,
    avg_latency_ms: 0,
    model_version: "gpt-4o-mini-2025-09",
    prompt_version: "v1.4",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440008",
    filename: "product_decisions.csv",
    status: "completed",
    total_count: 750,
    processed_count: 750,
    error_count: 0,
    started_at: "2024-01-14T11:15:00Z",
    completed_at: "2024-01-14T11:28:45Z",
    avg_latency_ms: 1100,
    model_version: "gpt-4o-mini-2025-09",
    prompt_version: "v1.2",
  },
];

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Search,
} from "lucide-react";
import { useState } from "react";
import { Input } from "../ui/input";

interface UploadData {
  id: string;
  filename: string;
  status: string;
  total_count: number;
  processed_count: number;
  error_count: number;
  started_at: string | null;
  completed_at: string | null;
  avg_latency_ms: number;
  model_version: string;
  prompt_version: string;
}

interface UploadsTableProps {
  uploads?: UploadData[];
}

type SortField =
  | "filename"
  | "status"
  | "total_count"
  | "started_at"
  | "avg_latency_ms";
type SortDirection = "asc" | "desc";

const UploadsTable = ({ uploads = DummyData }: UploadsTableProps) => {
  const [sortField, setSortField] = useState<SortField>("started_at");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [searchTerm, setSearchTerm] = useState("");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "processing":
        return <Clock className="w-4 h-4 text-blue-500" />;
      case "error":
        return <XCircle className="w-4 h-4 text-red-500" />;
      case "queued":
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-700 bg-green-100 border border-green-200 dark:text-green-300 dark:bg-green-900/30 dark:border-green-800";
      case "processing":
        return "text-blue-700 bg-blue-100 border border-blue-200 dark:text-blue-300 dark:bg-blue-900/30 dark:border-blue-800";
      case "error":
        return "text-red-700 bg-red-100 border border-red-200 dark:text-red-300 dark:bg-red-900/30 dark:border-red-800";
      case "queued":
        return "text-yellow-700 bg-yellow-100 border border-yellow-200 dark:text-yellow-300 dark:bg-yellow-900/30 dark:border-yellow-800";
      default:
        return "text-gray-700 bg-gray-100 border border-gray-200 dark:text-gray-300 dark:bg-gray-900/30 dark:border-gray-800";
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "—";
    return new Date(dateString).toLocaleString();
  };

  const formatDuration = (started: string | null, completed: string | null) => {
    if (!started) return "—";
    const start = new Date(started);
    const end = completed ? new Date(completed) : new Date();
    const diffMs = end.getTime() - start.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffSecs = Math.floor((diffMs % 60000) / 1000);
    return `${diffMins}m ${diffSecs}s`;
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  // Filter uploads based on search term
  const filteredUploads = uploads.filter((upload) => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      upload.filename.toLowerCase().includes(searchLower) ||
      upload.status.toLowerCase().includes(searchLower) ||
      upload.model_version.toLowerCase().includes(searchLower) ||
      upload.prompt_version.toLowerCase().includes(searchLower)
    );
  });

  const sortedUploads = [...filteredUploads].sort((a, b) => {
    // Always prioritize queued uploads (no start time) at the top
    const aIsQueued = !a.started_at;
    const bIsQueued = !b.started_at;

    if (aIsQueued && !bIsQueued) return -1;
    if (!aIsQueued && bIsQueued) return 1;

    // If both are queued or both are not queued, apply normal sorting
    let aValue: string | number | Date;
    let bValue: string | number | Date;

    switch (sortField) {
      case "filename":
        aValue = a.filename.toLowerCase();
        bValue = b.filename.toLowerCase();
        break;
      case "status":
        aValue = a.status.toLowerCase();
        bValue = b.status.toLowerCase();
        break;
      case "total_count":
        aValue = a.total_count;
        bValue = b.total_count;
        break;
      case "started_at":
        aValue = a.started_at ? new Date(a.started_at) : new Date(0);
        bValue = b.started_at ? new Date(b.started_at) : new Date(0);
        break;
      case "avg_latency_ms":
        aValue = a.avg_latency_ms;
        bValue = b.avg_latency_ms;
        break;
      default:
        return 0;
    }

    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  const SortButton = ({
    field,
    children,
  }: {
    field: SortField;
    children: React.ReactNode;
  }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center gap-1 hover:text-primary transition-colors"
    >
      {children}
      {sortField === field && (
        <span className="text-xs">{sortDirection === "asc" ? "↑" : "↓"}</span>
      )}
    </button>
  );

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Search by filename, status, model, or prompt version..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 h-9 border-2 focus:border-primary/50 transition-colors"
        />
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Showing{" "}
          <span className="font-semibold text-foreground">
            {sortedUploads.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-foreground">
            {uploads.length}
          </span>{" "}
          uploads
          {searchTerm && (
            <span className="ml-2 px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
              matching "{searchTerm}"
            </span>
          )}
        </div>
        <div className="text-xs text-muted-foreground">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      <div className="bg-card rounded-xl border-2 border-border overflow-hidden shadow-sm">
        <Table className="table-fixed w-full">
          <TableHeader>
            <TableRow className="bg-muted border-b-2 border-border">
              <TableHead className="font-semibold text-foreground w-[240px]">
                <SortButton field="filename">File</SortButton>
              </TableHead>
              <TableHead className="font-semibold text-foreground w-[150px]">
                <SortButton field="status">Status</SortButton>
              </TableHead>
              <TableHead className="font-semibold text-foreground w-[200px]">
                Progress
              </TableHead>

              <TableHead className="font-semibold text-foreground w-[180px]">
                <SortButton field="started_at">Started At</SortButton>
              </TableHead>
              <TableHead className="font-semibold text-foreground w-[100px]">
                <SortButton field="total_count">Total Rows</SortButton>
              </TableHead>
              <TableHead className="font-semibold text-foreground w-[100px]">
                Duration
              </TableHead>
              <TableHead className="font-semibold text-foreground w-[120px]">
                <SortButton field="avg_latency_ms">Avg Latency</SortButton>
              </TableHead>
              <TableHead className="font-semibold text-foreground w-[180px]">
                Model
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedUploads.map((upload) => (
              <TableRow
                key={upload.id}
                className="hover:bg-muted/30 transition-colors duration-200 border-b border-border/50"
              >
                <TableCell className="py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/20">
                      <FileText className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground text-sm w-[200px] truncate">
                        {upload.filename}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-3">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(upload.status)}
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded-full ${getStatusColor(upload.status)}`}
                    >
                      {upload.status.toUpperCase()}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="py-3">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground">
                        {upload.processed_count.toLocaleString()} /{" "}
                        {upload.total_count.toLocaleString()}
                      </span>
                      <span className="font-bold text-primary">
                        {upload.total_count > 0
                          ? Math.round(
                              (upload.processed_count / upload.total_count) *
                                100
                            )
                          : 0}
                        %
                      </span>
                    </div>
                    {upload.error_count > 0 && (
                      <div className="text-xs text-red-600 font-medium py-1 rounded-md">
                        {upload.error_count.toLocaleString()} errors
                      </div>
                    )}
                    <div className="w-full bg-muted rounded-full h-1.5 border border-border">
                      <div
                        className="bg-gradient-to-r from-primary to-primary/80 h-1.5 rounded-full transition-all duration-500 shadow-sm"
                        style={{
                          width: `${
                            upload.total_count > 0
                              ? (upload.processed_count / upload.total_count) *
                                100
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                </TableCell>

                <TableCell className="py-3">
                  <div className="text-sm">
                    <div className="font-semibold text-foreground">
                      {formatDate(upload.started_at)}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-3">
                  <span className="font-bold text-primary">
                    {upload.total_count.toLocaleString()}
                  </span>
                </TableCell>
                <TableCell className="py-3">
                  <div className="text-sm">
                    {upload.completed_at ? (
                      <div className="text-muted-foreground font-medium">
                        {formatDuration(upload.started_at, upload.completed_at)}
                      </div>
                    ) : upload.started_at ? (
                      <div className="text-blue-600 font-semibold px-2 py-1 rounded-md">
                        In Progress
                      </div>
                    ) : (
                      <div className="text-muted-foreground">Not Started</div>
                    )}
                  </div>
                </TableCell>
                <TableCell className="py-3">
                  {upload.avg_latency_ms > 0 ? (
                    <span className="text-sm font-bold text-primary bg-primary/10 px-2 py-1 rounded-md">
                      {upload.avg_latency_ms.toLocaleString()}ms
                    </span>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </TableCell>
                <TableCell className="py-3">
                  <div className="text-sm">
                    <div className="font-semibold text-foreground">
                      {upload.model_version}
                    </div>
                    <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
                      {upload.prompt_version}
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export { UploadsTable };
