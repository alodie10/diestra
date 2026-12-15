import { ImageResponse } from "next/og";

export const alt = "diestra. Agencia digital de IA";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#0F3D4C",
          padding: "80px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 112,
            fontWeight: 500,
            color: "#F4EDE1",
            lineHeight: 1,
          }}
        >
          diestra
        </div>
        <div
          style={{
            display: "flex",
            width: 96,
            height: 8,
            background: "#C8553D",
            marginTop: 28,
          }}
        />
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 42,
            color: "#F4EDE1",
          }}
        >
          Agencia digital de IA
        </div>
      </div>
    ),
    { ...size },
  );
}
