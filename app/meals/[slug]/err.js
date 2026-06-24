"use client";

export default function Error({ error, reset }) {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "2rem",
        backgroundColor: "#fed7d7",
        borderRadius: "2px solid #fc8181",
      }}
    >
      <h2>Oops! Something went wrong</h2>
      <p>We couldn&apos;t find that delecious meal you&apos;re looking for</p>
      <p style={{ fontSize: "0.9rem", color: "#666" }}>
        Error: {error.message}
      </p>

      <button
        onClick={reset}
        style={{
          padding: "0.5rem 1rem",
          backgroundColor: "#e53e3e",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          marginTop: "1rem",
        }}
      >
        Try Again
      </button>
    </div>
  );
}
