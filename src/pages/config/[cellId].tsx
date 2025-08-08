import { useRouter } from "next/router";
import { useButtonConfig } from "../../hooks/useButtonConfig";
import { useState, useEffect } from "react";

const COLORS = [
  { name: "Red", value: "#e53935" },
  { name: "Blue", value: "#1e88e5" },
  { name: "Green", value: "#43a047" },
  { name: "Orange", value: "#fb8c00" },
  { name: "Purple", value: "#8e24aa" },
];

export default function ConfigPage() {
  const router = useRouter();
  const { cellId } = router.query;
  const idx = Number(cellId);

  const { buttonConfigs, setButtonConfig, deleteButtonConfig } = useButtonConfig();

  const [title, setTitle] = useState("");
  const [hyperlink, setHyperlink] = useState("");
  const [color, setColor] = useState(COLORS[0].value);

  useEffect(() => {
    if (buttonConfigs[idx]) {
      setTitle(buttonConfigs[idx].title || "");
      setHyperlink(buttonConfigs[idx].hyperlink || "");
      setColor(buttonConfigs[idx].color || COLORS[0].value);
    }

  }, [idx, buttonConfigs]);

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setButtonConfig(idx, { title, hyperlink, color });
    router.push("/");
  };

  const handleDelete = () => {
    deleteButtonConfig(idx);
    router.push("/");
  };

  return (
    <div style={{ maxWidth: 400, margin: "60px auto", padding: 24, background: "#fff", borderRadius: 12, boxShadow: "0 2px 12px #0001" }}>
      <button onClick={() => router.push("/")} style={{ marginBottom: 24, background: "none", border: "none", color: "#1e88e5", fontSize: 18, cursor: "pointer" }}>
        ← Back
      </button>
      <form onSubmit={handleSave}>
        <div style={{ marginBottom: 18 }}>
          <label style={{ fontWeight: 600 }}>Title:</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Google"
            style={{ width: "100%", padding: 8, fontSize: 16, marginTop: 4, borderRadius: 6, border: "1px solid #ccc" }}
            required
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={{ fontWeight: 600 }}>Link:</label>
          <input
            type="url"
            value={hyperlink}
            onChange={e => setHyperlink(e.target.value)}
            placeholder="https://google.com"
            style={{ width: "100%", padding: 8, fontSize: 16, marginTop: 4, borderRadius: 6, border: "1px solid #ccc" }}
            required
          />
        </div>
        <div style={{ marginBottom: 24 }}>
          <label style={{ fontWeight: 600 }}>Color:</label>
          <select
            value={color}
            onChange={e => setColor(e.target.value)}
            style={{ width: "100%", padding: 8, fontSize: 16, marginTop: 4, borderRadius: 6, border: "1px solid #ccc", color }}
            required
          >
            {COLORS.map(c => (
              <option key={c.value} value={c.value} style={{ color: c.value }}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" style={{ width: "100%", padding: 12, fontSize: 18, background: "#1e88e5", color: "#fff", border: "none", borderRadius: 6, fontWeight: 600, marginBottom: 12 }}>
          Save
        </button>
        <button
          type="button"
          onClick={handleDelete}
          style={{ width: "100%", padding: 12, fontSize: 18, background: "#e53935", color: "#fff", border: "none", borderRadius: 6, fontWeight: 600 }}
        >
          Delete
        </button>
      </form>
    </div>
  );
}