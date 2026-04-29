import { AlertTriangle, BarChart3, Database, Eye, FileImage, Info, ShieldCheck, Video } from "lucide-react";
import type { PageId } from "../types";
import { Badge } from "./ui/badge";
import { cn } from "../lib/utils";

const navItems: { id: PageId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "image", label: "Image Detection", icon: FileImage },
  { id: "video", label: "Video Detection", icon: Video },
  { id: "batch", label: "Batch Results", icon: Database },
  { id: "about", label: "About Model", icon: Info },
];

interface SidebarProps {
  activePage: PageId;
  onPageChange: (page: PageId) => void;
}

export function Sidebar({ activePage, onPageChange }: SidebarProps) {
  return (
    <aside className="glass-card fixed inset-x-4 top-4 z-20 rounded-2xl p-4 lg:inset-y-4 lg:left-4 lg:right-auto lg:w-72">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-rv-primary/40 bg-rv-primary/15 text-rv-primary">
          <Eye className="h-6 w-6" />
        </div>
        <div>
          <p className="font-mono text-lg font-bold text-rv-text">RealVision</p>
          <p className="text-xs text-rv-muted">Media Forensics Lab</p>
          <p className="mt-1 text-[11px] font-medium text-rv-muted">Website made by Sahar Sabbagh</p>
        </div>
      </div>

      <nav className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={cn(
                "focus-ring flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-all",
                active
                  ? "bg-rv-primary/15 text-rv-primary ring-1 ring-rv-primary/40"
                  : "text-rv-muted hover:bg-white/5 hover:text-rv-text",
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-5 hidden rounded-2xl border border-rv-border bg-rv-elevated/70 p-4 lg:block">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-rv-text">Model Status</span>
          <Badge tone="real">Loaded</Badge>
        </div>
        <div className="space-y-2 text-xs text-rv-muted">
          <p className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-rv-real" /> Detector: CNN / Transfer Learning
          </p>
          <p>Input Size: 224 x 224</p>
          <p>Mode: API or Mock fallback</p>
        </div>
      </div>

      <div className="mt-4 hidden rounded-2xl border border-rv-warning/30 bg-rv-warning/10 p-4 text-xs text-yellow-100 lg:block">
        <div className="mb-2 flex items-center gap-2 font-semibold">
          <AlertTriangle className="h-4 w-4" />
          Uncertainty Notice
        </div>
        <p>Predictions are estimates and should not be treated as proof.</p>
      </div>
    </aside>
  );
}
