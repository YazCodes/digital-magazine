export default function Home() {
  return (
    <main style={{ textAlign: "center", padding: "50px" }}>
      <h1>✨ Welcome to Room ✨</h1>
      <p>Enter a room:</p>
      <nav style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        <a href="/music">🎶 Music</a>
        <a href="/fashion">👗 Fashion</a>
        <a href="/travel">🌍 Travel</a>
        <a href="/culture">🎭 Culture</a>
      </nav>
    </main>
  );
}
