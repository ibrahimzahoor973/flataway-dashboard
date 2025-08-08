import React from "react";
import { useRouter } from "next/router";
import { useButtonConfig } from "../hooks/useButtonConfig";

export default function Dashboard() {
  const router = useRouter();
  const { buttonConfigs, deleteButtonConfig } = useButtonConfig();

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: "bold" }}>
        Customizable Dashboard
      </h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 120px)",
          gridTemplateRows: "repeat(3, 120px)",
          gap: "32px",
          justifyContent: "center",
          marginTop: "32px",
        }}
      >
        {buttonConfigs.map((config, idx) => (
          <div
            key={idx}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid #222",
              borderRadius: "12px",
              background: "#fff",
              height: "120px",
              width: "120px",
            }}
          >
            {config.hyperlink ? (
              <>
                <button
                  onClick={() => router.push(`/config/${idx}`)}
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    background: "#fff",
                    border: "1px solid #bbb",
                    borderRadius: "50%",
                    width: 28,
                    height: 28,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 0,
                    cursor: "pointer",
                    boxShadow: "0 1px 3px #0001",
                    zIndex: 2,
                  }}
                  title="Edit"
                  aria-label="Edit"
                >
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    stroke="#555"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12.1 3.9l-8.2 8.2-1.4 4.1 4.1-1.4 8.2-8.2c.4-.4.4-1 0-1.4l-1.3-1.3c-.4-.4-1-.4-1.4 0z" />
                  </svg>
                </button>
                <button
                  onClick={() => deleteButtonConfig(idx)}
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    background: "#fff",
                    border: "1px solid #bbb",
                    borderRadius: "50%",
                    width: 28,
                    height: 28,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 0,
                    cursor: "pointer",
                    boxShadow: "0 1px 3px #0001",
                    zIndex: 2,
                  }}
                  title="Delete"
                  aria-label="Delete"
                >
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    stroke="#d32f2f"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="3 6 5 6 13 6" />
                    <path d="M8 6v6" />
                    <path d="M10 6v6" />
                    <rect x="5" y="6" width="6" height="8" rx="1" />
                    <path d="M9 2v2" />
                    <path d="M7 2v2" />
                  </svg>
                </button>
                <button
                  style={{
                    width: 70,
                    height: 70,
                    borderRadius: "50%",
                    border: "none",
                    background: config.color || "#eee",
                    fontSize: 28,
                    color: "#fff",
                    cursor: "pointer",
                    fontWeight: "bold",
                    zIndex: 1,
                  }}
                  onClick={() => window.open(config.hyperlink, "_blank")}
                  title={config.title || config.hyperlink}
                >
                  {config.title ? config.title[0].toUpperCase() : "?"}
                </button>
              </>
            ) : (
              <button
                style={{
                  width: 70,
                  height: 70,
                  borderRadius: "50%",
                  border: "3px solid #111",
                  background: "#fff",
                  fontSize: 40,
                  color: "#111",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onClick={() => router.push(`/config/${idx}`)}
                aria-label="Configure"
              >
                +
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}