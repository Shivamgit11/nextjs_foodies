import Link from "next/link";

export default function Home() {
  return (
   <div>
    <nav className="flex gap-4 p-4 bg-[#a19a9a] text-white mb-[2rem]">
      <Link href="/" className="mr-[1rem]">Home</Link>
      <Link href="/about" className="mr-[1rem]">About</Link>
      <Link href="/contact">Contact</Link>
    </nav>
    <main>
      <h1>Welcome to Foodies</h1>
      <p>Discover and share amazing recipes from around the world!</p>
      <p>Join our community and work toghether</p>
    </main>
    </div>
  );
}
