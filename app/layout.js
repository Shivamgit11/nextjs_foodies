import "./globals.css";
import Link from "next/link";
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* <head>
        <title>Foodies</title>
      </head> */}
      <body>
        <header style={{ backgroundColor: "#2d3748", color: "white", padding: "1rem 2rem", boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <h1 style={{margin: 0}}> Foodies Community</h1>
            <nav className="flex gap-4 text-white ">
              <Link href="/" className="text-white mr-[1rem] text-decoration-none">
                Home
              </Link>
              <Link href="/about" className="text-white mr-[1rem] text-decoration-none">
                About
              </Link>
              <Link href="/contact" className="text-white mr-[1rem] text-decoration-none">
                Contact
              </Link>
            </nav>
          </div>
        </header>
        <main style={{ padding: "2rem" }}>
        {children}
        </main>
        <footer style={{ backgroundColor: "#2d3748", color: "white", padding: "1rem 2rem", textAlign: "center" }}>
          <p>&copy; 2025 Foodies community - share the love of food</p>
        </footer>
      </body>
    </html>
  );
}
