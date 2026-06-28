import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 – Page Not Found | Paryavaran Mitra</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div
        style={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "2rem",
          gap: "1rem",
        }}
      >
        <p
          style={{
            fontSize: "6rem",
            fontWeight: "700",
            color: "#3a5a40",
            lineHeight: 1,
            margin: 0,
          }}
        >
          404
        </p>

        <h1 style={{ margin: 0, fontSize: "1.75rem" }}>Page Not Found</h1>

        <p style={{ maxWidth: "420px", color: "#555" }}>
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <Link
          to="/"
          style={{
            marginTop: "1rem",
            display: "inline-block",
            padding: "0.75rem 2rem",
            background: "#3a5a40",
            color: "#fff",
            borderRadius: "0.375rem",
            fontWeight: "600",
            textDecoration: "none",
          }}
        >
          Return Home
        </Link>
      </div>
    </>
  );
}