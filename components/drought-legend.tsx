export function DroughtLegend() {
  return (
    <div className="flex items-center gap-4 text-sm">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-drought-low" />
        <span>Low Risk</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-drought-medium" />
        <span>Medium Risk</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-drought-high" />
        <span>High Risk</span>
      </div>
    </div>
  );
}
