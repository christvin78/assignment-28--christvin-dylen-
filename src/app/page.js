export default function HomePage() {
  return (
    <main style={{ padding: 40 }}>
      <h1>Welcome to Student Management Quiz</h1>
      <p>Silahkan menuju halaman Quiz:</p>

      <a
        href="/students/quiz"
        style={{
          padding: "10px 16px",
          background: "#1677ff",
          color: "#fff",
          borderRadius: 6,
          textDecoration: "none"
        }}
      >
        Go to Quiz Page
      </a>
    </main>
  );
}
