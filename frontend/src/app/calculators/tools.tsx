"use client";
import { useState } from "react";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});
const fmt = (value: number) =>
  value.toLocaleString("en-IN", { maximumFractionDigits: 5 });
type Values = number[];
type Tool = {
  title: string;
  fields: string[];
  units?: string[];
  result: (v: Values, unit: string) => string;
};
const extra = "Wastage (%)";
const tools: Tool[] = [
  {
    title: "Flooring",
    fields: [
      "Length",
      "Width",
      extra,
      "Material rate per square unit (₹)",
      "Installation rate per square unit (₹)",
    ],
    units: ["ft", "m"],
    result: (v, u) => {
      const area = v[0] * v[1],
        allowance = (area * v[2]) / 100,
        total = area + allowance;
      return (
        "Area " +
        fmt(area) +
        u +
        "² · Allowance " +
        fmt(allowance) +
        u +
        "² · Required " +
        fmt(total) +
        u +
        "²" +
        (v[3] || v[4]
          ? " · Material " +
            inr.format(total * v[3]) +
            " · Installation " +
            inr.format(area * v[4]) +
            " · Total " +
            inr.format(total * v[3] + area * v[4])
          : "")
      );
    },
  },
  {
    title: "Tile count",
    fields: ["Area (m²)", "Tile length (mm)", "Tile width (mm)", extra],
    result: (v) => {
      const count = (1e6 * v[0]) / (v[1] * v[2]),
        base = Math.ceil(count),
        total = Math.ceil((count * (100 + v[3])) / 100);
      return (
        base + " tiles + " + (total - base) + " extra = " + total + " tiles"
      );
    },
  },
  {
    title: "Unit conversion",
    fields: ["Value"],
    units: ["ft² to m²", "m² to ft²", "ft to m", "mm to cm", "mm to inches"],
    result: (v, u) => {
      const conversions: Record<string, number> = {
        "ft² to m²": 0.09290304,
        "m² to ft²": 1 / 0.09290304,
        "ft to m": 0.3048,
        "mm to cm": 0.1,
        "mm to inches": 1 / 25.4,
      };
      return fmt(v[0] * conversions[u]) + " " + u.split(" to ")[1];
    },
  },
  {
    title: "Slab weight",
    fields: [
      "Length (mm)",
      "Width (mm)",
      "Thickness (mm)",
      "Density (kg/m³, confirm with supplier)",
    ],
    result: (v) => fmt((v[0] * v[1] * v[2] * v[3]) / 1e9) + " kg estimated",
  },
];
function Calculator({ tool }: { tool: Tool }) {
  const [answer, setAnswer] = useState("");
  return (
    <form
      onChange={() => setAnswer("")}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const values = tool.fields.map((_, i) => Number(data.get(String(i))));
        setAnswer(tool.result(values, String(data.get("unit"))));
      }}
    >
      <h2>{tool.title}</h2>
      <div className="form-grid">
        {tool.units && (
          <label>
            Units
            <select name="unit">
              {tool.units.map((unit) => (
                <option key={unit}>{unit}</option>
              ))}
            </select>
          </label>
        )}
        {tool.fields.map((name, i) => (
          <label key={name}>
            {name}
            <input
              type="number"
              min={name === extra || name.includes("rate") ? 0 : 0.000001}
              max={name === extra ? 100 : 1e9}
              required={!name.includes("rate")}
              defaultValue={name === extra ? 10 : undefined}
              name={String(i)}
              step="any"
            />
          </label>
        ))}
      </div>
      <button className="action">Calculate {tool.title.toLowerCase()}</button>
      <output className="font-semibold" aria-live="polite">
        {answer}
      </output>
    </form>
  );
}
export function Calculators() {
  return tools.map((tool) => <Calculator key={tool.title} tool={tool} />);
}
