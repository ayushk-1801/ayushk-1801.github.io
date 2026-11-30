import { ImageResponse } from "next/og";
import portfolio from "@/data/portfolio.json";

export const alt =
  "Ayush Kumar Anand, Systems and Infrastructure Engineer focused on distributed systems, storage, consensus, and edge orchestration.";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#ffffff",
          color: "#18181b",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            width: 884,
            height: "100%",
            padding: "64px 64px 64px 65px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontSize: 64, fontWeight: 400, letterSpacing: -2.5, lineHeight: 1.1 }}>
              {portfolio.profile.name}
            </div>
            <div style={{ marginTop: 16, fontSize: 32, color: "#555560" }}>
              {portfolio.profile.role}
            </div>
            <div style={{ marginTop: 24, fontSize: 23, color: "#73737f" }}>
              Distributed systems, storage, consensus &amp; edge orchestration.
            </div>
          </div>
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 250,
              height: 250,
              display: "flex",
              borderRadius: 999,
              border: "1px solid #dedee3",
              overflow: "hidden",
              transform: "translateX(-16px)",
            }}
          >
            <img
              alt=""
              height={250}
              src={portfolio.profile.avatarUrl}
              style={{ width: 250, height: 250, objectFit: "cover" }}
              width={250}
            />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
