import { useState } from "react";
import { useComplaints, useSubmitComplaint, ComplaintRow } from "@/hooks/useComplaints";
import { usePlots } from "@/hooks/usePlots";
import { useRegions } from "@/hooks/useRegions";
import { cn } from "@/lib/utils";
import {
  Search, Plus, X, MapPin, Clock, AlertCircle, CheckCircle2,
  FileSearch, MessageSquare, Send
} from "lucide-react";
import { toast } from "sonner";

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  pending: { label: "Pending", color: "text-status-warning", bg: "bg-status-warning-bg border-status-warning/15" },
  under_review: { label: "Under Review", color: "text-primary", bg: "bg-secondary border-border" },
  investigating: { label: "Investigating", color: "text-navy-muted", bg: "bg-secondary border-border" },
  resolved: { label: "Resolved", color: "text-status-compliant", bg: "bg-status-compliant-bg border-status-compliant/15" },
  dismissed: { label: "Dismissed", color: "text-muted-foreground", bg: "bg-secondary border-border" },
};

const priorityConfig: Record<string, { label: string; color: string }> = {
  low: { label: "Low", color: "text-muted-foreground" },
  medium: { label: "Medium", color: "text-status-warning" },
  high: { label: "High", color: "text-status-violation" },
  critical: { label: "Critical", color: "text-status-violation font-bold" },
};

const Complaints = () => {
  const { data: complaints = [], isLoading } = useComplaints();
  const { data: plots = [] } = usePlots();
  const { data: regions = [] } = useRegions();
  const submitMutation = useSubmitComplaint();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showForm, setShowForm] = useState(false);

  const filtered = complaints.filter(c => {
    const matchesStatus = statusFilter === "all" || c.status === statusFilter;
    const q = search.toLowerCase();
    const matchesSearch = !q ||
      c.complaint_code.toLowerCase().includes(q) ||
      c.complainant_name.toLowerCase().includes(q) ||
      c.complaint_type.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const statusCounts = {
    all: complaints.length,
    pending: complaints.filter(c => c.status === "pending").length,
    under_review: complaints.filter(c => c.status === "under_review").length,
    investigating: complaints.filter(c => c.status === "investigating").length,
    resolved: complaints.filter(c => c.status === "resolved").length,
  };

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1440px] mx-auto">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <h1 className="text-xl font-bold tracking-tight text-foreground">
            Complaints & Grievances
          </h1>
          <p className="text-sm text-muted-foreground">
            Track and manage complaints linked to industrial plots across Chhattisgarh
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          New Complaint
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-0.5 rounded-lg border bg-secondary/30 p-0.5">
          {(["all", "pending", "under_review", "investigating", "resolved"] as const).map(key => (
            <button
              key={key}
              onClick={() => setStatusFilter(key)}
              className={cn(
                "rounded-md px-3 py-1.5 text-2xs font-semibold transition-all duration-150",
                statusFilter === key
                  ? "bg-card text-card-foreground shadow-sm"
                  : "text-muted-foreground hover:text-secondary-foreground"
              )}
            >
              {key === "all" ? "All" : key.replace("_", " ").replace(/\b\w/g, l => l.toUpperCase())}
              <span className="ml-1.5 font-mono text-muted-foreground/60">
                {statusCounts[key as keyof typeof statusCounts] ?? 0}
              </span>
            </button>
          ))}
        </div>

        <div className="flex-1" />

        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search complaints…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="h-8 w-56 rounded-lg border bg-card pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
          />
        </div>
      </div>

      {/* Complaints list */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="rounded-lg border bg-card p-5 animate-pulse">
              <div className="h-4 w-48 bg-secondary rounded mb-3" />
              <div className="h-3 w-full bg-secondary rounded mb-2" />
              <div className="h-3 w-2/3 bg-secondary rounded" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <MessageSquare className="h-10 w-10 text-muted-foreground/20 mb-3" />
          <p className="text-sm font-semibold text-muted-foreground">No complaints found</p>
          <p className="text-xs text-muted-foreground/60 mt-1">Adjust filters or submit a new complaint</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(complaint => (
            <ComplaintCard key={complaint.id} complaint={complaint} />
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between border-t pt-4">
        <span className="text-2xs text-muted-foreground font-medium">
          Showing <span className="font-mono font-semibold">{filtered.length}</span> of{" "}
          <span className="font-mono font-semibold">{complaints.length}</span> complaints
        </span>
        <span className="text-2xs text-muted-foreground/50">
          Data source: Portal, Field Reports, Public Grievance System
        </span>
      </div>

      {/* New Complaint Modal */}
      {showForm && (
        <ComplaintForm
          plots={plots}
          regions={regions}
          onSubmit={async (data) => {
            try {
              await submitMutation.mutateAsync(data);
              toast.success("Complaint submitted successfully");
              setShowForm(false);
            } catch (err: any) {
              toast.error(err.message || "Failed to submit complaint");
            }
          }}
          onClose={() => setShowForm(false)}
          isSubmitting={submitMutation.isPending}
        />
      )}
    </div>
  );
};

const ComplaintCard = ({ complaint }: { complaint: ComplaintRow }) => {
  const status = statusConfig[complaint.status] || statusConfig.pending;
  const priority = priorityConfig[complaint.priority] || priorityConfig.medium;

  return (
    <div className="rounded-lg border bg-card shadow-card overflow-hidden hover:shadow-card-hover transition-shadow">
      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-mono font-bold text-card-foreground">
                {complaint.complaint_code}
              </span>
              <span className={cn("inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-2xs font-semibold", status.bg, status.color)}>
                {status.label}
              </span>
              <span className={cn("text-2xs font-semibold uppercase tracking-wide", priority.color)}>
                {priority.label}
              </span>
            </div>
            <p className="text-xs font-semibold text-card-foreground">{complaint.complaint_type}</p>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="flex items-center gap-1 text-2xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {new Date(complaint.submitted_at).toLocaleDateString("en-IN", {
                day: "2-digit", month: "short", year: "numeric"
              })}
            </div>
          </div>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
          {complaint.description}
        </p>

        <div className="flex items-center gap-4 text-2xs text-muted-foreground/70">
          <span className="font-medium text-card-foreground">{complaint.complainant_name}</span>
          {complaint.plot && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {complaint.plot.plot_code} · {complaint.plot.name}
            </span>
          )}
          {complaint.region && (
            <span>{complaint.region.name}</span>
          )}
          {complaint.source && (
            <span className="ml-auto text-2xs italic">{complaint.source}</span>
          )}
        </div>
      </div>
    </div>
  );
};

const ComplaintForm = ({
  plots,
  regions,
  onSubmit,
  onClose,
  isSubmitting,
}: {
  plots: any[];
  regions: any[];
  onSubmit: (data: any) => Promise<void>;
  onClose: () => void;
  isSubmitting: boolean;
}) => {
  const [form, setForm] = useState({
    complainant_name: "",
    complainant_contact: "",
    complaint_type: "",
    description: "",
    plot_id: "",
    region_id: "",
    priority: "medium" as "low" | "medium" | "high" | "critical",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: any = {
      complainant_name: form.complainant_name,
      complaint_type: form.complaint_type,
      description: form.description,
      priority: form.priority,
    };
    if (form.complainant_contact) payload.complainant_contact = form.complainant_contact;
    if (form.plot_id) payload.plot_id = form.plot_id;
    if (form.region_id) payload.region_id = form.region_id;
    onSubmit(payload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm">
      <div className="w-full max-w-[520px] mx-4 rounded-xl border bg-card shadow-elevated animate-fade-in">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h3 className="text-sm font-bold text-card-foreground">Submit New Complaint</h3>
          <button onClick={onClose} className="rounded-lg p-1.5 hover:bg-secondary transition-colors">
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Complainant Name *">
              <input
                type="text"
                value={form.complainant_name}
                onChange={e => setForm({ ...form, complainant_name: e.target.value })}
                className="w-full h-9 rounded-lg border bg-card px-3 text-xs focus:outline-none focus:ring-2 focus:ring-ring/30"
                required
              />
            </FormField>
            <FormField label="Contact">
              <input
                type="text"
                value={form.complainant_contact}
                onChange={e => setForm({ ...form, complainant_contact: e.target.value })}
                className="w-full h-9 rounded-lg border bg-card px-3 text-xs focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </FormField>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Complaint Type *">
              <select
                value={form.complaint_type}
                onChange={e => setForm({ ...form, complaint_type: e.target.value })}
                className="w-full h-9 rounded-lg border bg-card px-3 text-xs focus:outline-none focus:ring-2 focus:ring-ring/30"
                required
              >
                <option value="">Select type</option>
                <option value="Encroachment">Encroachment</option>
                <option value="Unauthorized Construction">Unauthorized Construction</option>
                <option value="Boundary Violation">Boundary Violation</option>
                <option value="Road Obstruction">Road Obstruction</option>
                <option value="Environmental Hazard">Environmental Hazard</option>
                <option value="Vacant Land Misuse">Vacant Land Misuse</option>
                <option value="Other">Other</option>
              </select>
            </FormField>
            <FormField label="Priority *">
              <select
                value={form.priority}
                onChange={e => setForm({ ...form, priority: e.target.value as any })}
                className="w-full h-9 rounded-lg border bg-card px-3 text-xs focus:outline-none focus:ring-2 focus:ring-ring/30"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </FormField>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Region">
              <select
                value={form.region_id}
                onChange={e => setForm({ ...form, region_id: e.target.value })}
                className="w-full h-9 rounded-lg border bg-card px-3 text-xs focus:outline-none focus:ring-2 focus:ring-ring/30"
              >
                <option value="">Select region</option>
                {regions.map((r: any) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </FormField>
            <FormField label="Related Plot">
              <select
                value={form.plot_id}
                onChange={e => setForm({ ...form, plot_id: e.target.value })}
                className="w-full h-9 rounded-lg border bg-card px-3 text-xs focus:outline-none focus:ring-2 focus:ring-ring/30"
              >
                <option value="">Select plot</option>
                {plots.map((p: any) => (
                  <option key={p.id} value={p.id}>{p.plot_code} — {p.name}</option>
                ))}
              </select>
            </FormField>
          </div>

          <FormField label="Description *">
            <textarea
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              rows={3}
              className="w-full rounded-lg border bg-card px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-ring/30 resize-none"
              required
            />
          </FormField>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-xs font-semibold text-muted-foreground hover:bg-secondary transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors"
            >
              <Send className="h-3.5 w-3.5" />
              {isSubmitting ? "Submitting..." : "Submit Complaint"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const FormField = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="space-y-1.5">
    <label className="text-2xs font-semibold text-muted-foreground uppercase tracking-wider">{label}</label>
    {children}
  </div>
);

export default Complaints;
