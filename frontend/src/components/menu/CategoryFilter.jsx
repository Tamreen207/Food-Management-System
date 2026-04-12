export default function CategoryFilter({ selectedFilter, onChange }) {
  const filters = [
    { key: "all", label: "All" },
    { key: "veg", label: "Veg 🟢" },
    { key: "non-veg", label: "Non-Veg 🔴" },
  ];

  return (
    <div className="menu-filter-row" role="tablist" aria-label="Veg or Non-Veg filter">
      {filters.map((filter) => (
        <button
          key={filter.key}
          type="button"
          className={`menu-filter-btn ${selectedFilter === filter.key ? "menu-filter-btn-active" : ""}`}
          onClick={() => onChange(filter.key)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
