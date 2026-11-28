const styles = {
  Planned: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  "In Progress": "border-sky-400/40 bg-sky-400/10 text-sky-300",
  Active: "border-sky-400/40 bg-sky-400/10 text-sky-300",
};

export default function StatusBadge({ status }) {
  const s = (status || "").trim();
  // Completed projects (and empty status) show no badge at all
  if (!s || s.toLowerCase() === "completed") return null;
  const key = s.toLowerCase().replace(/\s+/g, "") === "inprogress" ? "In Progress" : s;
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        styles[key] || styles.Planned
      }`}
    >
      {s}
    </span>
  );
}
