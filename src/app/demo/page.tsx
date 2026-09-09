import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fact Knowledge Layer — Demo",
  description: "Three minute walkthrough.",
};

const SRC = "https://content.a2ys.dev/demo-small.mp4";

export default function Page() {
  return (
    <main
      style={{
        position: "fixed",
        inset: 0,
        display: "grid",
        placeItems: "center",
        background: "#08090b",
        padding: "clamp(0px, 2vw, 32px)",
      }}
    >
      <video
        src={SRC}
        controls
        autoPlay
        playsInline
        preload="metadata"
        style={{
          width: "100%",
          height: "100%",
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",
          display: "block",
          borderRadius: 10,
          outline: "none",
        }}
      />
    </main>
  );
}
