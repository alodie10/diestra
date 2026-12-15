import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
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
          fontSize: 22,
          fontWeight: 500,
        }}
      >
        d
      </div>
    ),
    { ...size },
  );
}
