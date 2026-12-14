/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Cloudspot — Súbete a la nube | Vapes en Cusco (18+)";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

async function toDataUri(fileName: string, mime: string) {
  const fullPath = path.join(process.cwd(), "public", "images", fileName);
  const buf = await readFile(fullPath);
  return `data:${mime};base64,${buf.toString("base64")}`;
}

export default async function OpenGraphImage() {
  const [logoSrc, productSrc] = await Promise.all([
    toDataUri("cloudspot-logo.png", "image/png"),
    toDataUri("product-eco2-pink.jpg", "image/jpeg"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          backgroundColor: "#F5F3EE",
          border: "8px solid #0A0A0A",
          color: "#0A0A0A",
          fontFamily: "sans-serif",
        }}
      >
        {/* Left column */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "48px 52px",
            borderRight: "6px solid #0A0A0A",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <img src={logoSrc} alt="Cloudspot" height={84} style={{ objectFit: "contain" }} />
            <div
              style={{
                backgroundColor: "#0A0A0A",
                color: "#FFFFFF",
                padding: "8px 16px",
                fontSize: "22px",
                fontWeight: 900,
              }}
            >
              18+
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: "72px",
                fontWeight: 900,
                lineHeight: 0.95,
                letterSpacing: "-2px",
              }}
            >
              <span>SÚBETE A LA</span>
              <span
                style={{
                  backgroundColor: "#E60067",
                  color: "#FFFFFF",
                  padding: "4px 14px",
                  alignSelf: "flex-start",
                  marginTop: "6px",
                }}
              >
                NUBE.
              </span>
            </div>
            <div style={{ fontSize: "26px", color: "#4A4843", fontWeight: 600 }}>
              Kit Life Pod Eco II y cartuchos 10K • Entregas en Cusco
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "4px solid #0A0A0A",
              paddingTop: "20px",
            }}
          >
            <div style={{ fontSize: "24px", fontWeight: 800 }}>@_CLOUDSPOT</div>
            <div
              style={{
                backgroundColor: "#E60067",
                color: "#FFFFFF",
                padding: "10px 22px",
                fontSize: "34px",
                fontWeight: 900,
              }}
            >
              DESDE S/ 70
            </div>
          </div>
        </div>

        {/* Right product column */}
        <div
          style={{
            width: "430px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#FFFFFF",
            padding: "36px",
          }}
        >
          <img
            src={productSrc}
            alt="Kit Life Pod Eco II"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
