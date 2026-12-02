const styles = {
  Planned: "text-amber-300",
  "In Progress": "text-secondary",
  Pursuing: "text-secondary",
  Active: "text-secondary",
};

export default function StatusBadge({ status }) {
  const s = (status || "").trim();
  // Completed projects (and empty status) show nothing
  if (!s || s.toLowerCase() === "completed") return null;
  const key = s.toLowerCase().replace(/\s+/g, "") === "inprogress" ? "In Progress" : s;
  return (
    <span className={`inline-flex items-center text-xs font-semibold ${styles[key] || styles.Planned}`}>
      {s}
    </span>
  );
}
