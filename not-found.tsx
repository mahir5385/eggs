import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container page-head" style={{ paddingBottom: 96 }}>
      <h1>Page not found</h1>
      <p>That page does not exist. Try the shop instead.</p>
      <Link className="btn" href="/shop">Go to shop</Link>
    </div>
  );
}
