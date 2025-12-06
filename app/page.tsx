import Link from "next/link";

export default function Home() {
  return (
    <div className="page-shell">
      <div className="glass card" style={{ padding: 28 }}>
        <div className="badge">
          <span role="img" aria-label="sparkles">
            ✨
          </span>
          Minimal shop demo
        </div>
        <h1 className="headline">
          Shop <span className="headline-accent">smarter</span> with a crisp,
          modern cart flow.
        </h1>
        <p className="subhead">
          Browse products, add them to your cart, and see real-time totals with
          a clean, focused interface built on Next.js server actions.
        </p>
        <div className="cta-row">
          <Link href="/products" className="btn btn-primary">
            Browse products
          </Link>
          <Link href="/cart" className="btn btn-ghost">
            View cart
          </Link>
        </div>
        <div className="divider" />
        <div className="pill">
          <span role="img" aria-label="lightning">
            ⚡
          </span>
          Instant updates, zero page refresh.
        </div>
      </div>
    </div>
  );
}
