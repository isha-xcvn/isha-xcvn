import Link from "next/link";

const buttonStyle = {
  display: "block",
  background: "#ffb700",
  color: "#1a1a1a",
  padding: "12px 28px",
  borderRadius: "999px",
  fontSize: "16px",
  textDecoration: "none",
  textAlign: "center",
};

export default function Home() {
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
        <h1 style={{ marginBottom: "24px", fontSize: "32px", fontWeight: "bold" }}>Home - Updated</h1>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <Link href="/profile" style={buttonStyle}>Profile</Link>
          <Link href="/contact" style={buttonStyle}>Contact</Link>
        </div>
      </div>
    </main>
  );
}