export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "2rem"
      }}
    >
      <h1>404</h1>

      <p>
        The page you're looking for doesn't exist.
      </p>

      <a
        href="/"
        style={{
          marginTop: "1rem",
          color: "#3a5a40",
          fontWeight: "600"
        }}
      >
        Return Home
      </a>
    </div>
  );
}