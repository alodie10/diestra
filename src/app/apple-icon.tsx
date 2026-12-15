import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F4EDE1",
          color: "#0F3D4C",
          fontSize: 120,
          fontWeight: 500,
        }}
      >
        d
      </div>
    ),
    { ...size },
  );
}
