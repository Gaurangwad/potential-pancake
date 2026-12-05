import { ImageResponse } from "next/og";

// Social share card for links to Ooze (WhatsApp, X, LinkedIn, iMessage).
export const alt = "Ooze — find the money oozing out of your accounts";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(ellipse at 70% 30%, #12402c 0%, #06110b 55%, #040b08 100%)",
          color: "#e9f4ee",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>ooze</div>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#69e6ab", boxShadow: "0 0 24px #69e6ab" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            Find the money
          </div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            <span style={{ color: "#69e6ab" }}>oozing out</span>
            <span>&nbsp;of your accounts.</span>
          </div>
          <div style={{ fontSize: 30, color: "rgba(204,224,214,0.7)", marginTop: 28 }}>
            Forgotten subscriptions, converted trials, duplicates and price creep — in seconds.
          </div>
        </div>
        <div style={{ fontSize: 22, letterSpacing: 4, color: "rgba(204,224,214,0.55)" }}>
          FREE · NO SIGNUP · STATEMENTS NEVER STORED
        </div>
      </div>
    ),
    size,
  );
}
