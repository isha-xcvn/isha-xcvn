"use client";

import { useRouter } from "next/navigation";

const placeholder =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><rect width='160' height='160' fill='#ffb700'/><circle cx='80' cy='62' r='28' fill='#b84c00'/><ellipse cx='80' cy='140' rx='46' ry='38' fill='#b84c00'/></svg>`
  );

export default function Profile() {
  const router = useRouter();
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#ffffff",
      }}
    >
      <div
        style={{
          background: "#b84c00",
          color: "#1a1a1a",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
          textAlign: "center",
          width: "320px",
        }}
      >
        <h1
          style={{
            marginBottom: "20px",
            color: "#1a1a1a",
            fontSize: "32px",
            fontWeight: "bold",
          }}
        >
          Profile
        </h1>
        <img
          src="https://media.tenor.com/QO1_8UtpjXkAAAAM/sleeping-scammer.gif"
          alt="Profile picture"
          width={160}
          height={160}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = placeholder;
          }}
          style={{
            borderRadius: "50%",
            objectFit: "cover",
            border: "4px solid #ffb700",
            marginBottom: "16px",
            display: "block",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        />
        <h2 style={{ marginBottom: "4px", fontSize: "22px", fontWeight: "bold" }}>
          Trisha Amor P. Dicampong
        </h2>
        <p style={{ color: "#2b1400", marginBottom: "24px" }}>
          BSIT / 2ND YEAR
        </p>
        <button
          onClick={() => router.back()}
          style={{
            background: "#2b6cb0",
            color: "#ffffff",
            border: "none",
            padding: "10px 24px",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          ← Back
        </button>
      </div>
    </main>
  );
}