import Link from "next/link";

export default function MealsLayout({ children }) {
  return (
    <div>
      <div
        style={{
          backgroundColor: "#fffb0",
          padding: "1rem",
          borderRadius: "8px",
          marginTop: "2rem",
          border: "2px solid #ffd700",
        }}
      >
        <h2
          style={{
            margin: 0,
            color: "#db9e2e",
          }}
        >
          Meals Section
        </h2>
        <p style={{ margin: "0..5rem 0 0 0", color: "#744210" }}>
          Discover amazing recipes from our community of food lovers
        </p>
      </div>
      <nav
        style={{
          marginTop: "2rem",
        }}
      >
        <Link
          href={"/meals"}
          style={{
            marginRight: "1rem",
            padding: "0.5rem 1rem",
            backgroundColor: "#ed8936",
            color: "white",
            textDecoration: "none",
            borderRadious: "4px",
          }}
        >
          All Meals
        </Link>
        <Link
          href="/meals/share"
          style={{
            marginRight: "1rem",
            padding: "0.5rem 1rem",
            backgroundColor: "#ed8936",
            color: "white",
            textDecoration: "none",
            borderRadious: "4px",
          }}
        >
          Share Your Recipe
        </Link>
      </nav>
      {children}
    </div>
  );
}
