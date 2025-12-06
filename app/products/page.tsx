import React from "react";
import { getAllProducts } from "../../lib/products";
import { addToCartAction } from "../actions/cartActions";

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <div className="page-shell">
      <div className="glass card" style={{ padding: 26 }}>
        <div className="badge">Catalog</div>
        <h1 className="headline">Pick your next favorite.</h1>
        <p className="subhead">
          Add products directly to your cart and move between pages without
          losing your place.
        </p>
        <div className="divider" />
        <div className="grid-cards">
          {products.map((p) => {
            const price = p.price.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            });
            return (
              <div key={p.id} className="glass card">
                <div className="pill">
                  <span role="img" aria-label="cube">
                    🧊
                  </span>
                  In stock
                </div>
                <div
                  style={{
                    margin: "12px 0",
                    borderRadius: 12,
                    overflow: "hidden",
                    background:
                      "linear-gradient(135deg, rgba(99,248,167,0.15), rgba(110,231,255,0.08))",
                    border: "1px solid var(--card-border)",
                    minHeight: 140,
                    display: "grid",
                    placeItems: "center",
                    color: "var(--muted)",
                    fontWeight: 600,
                    letterSpacing: 0.3,
                  }}
                >
                  {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.image}
                      alt={p.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    p.name
                  )}
                </div>
                <h3 style={{ margin: "8px 0 4px", fontSize: 18 }}>{p.name}</h3>
                <p style={{ color: "var(--muted)", margin: 0 }}>{price}</p>
                <form
                  action={addToCartAction}
                  style={{
                    marginTop: 14,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <input type="hidden" name="productId" value={p.id} />
                  <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
                    Add to cart
                  </button>
                </form>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
