import React from "react";
import Link from "next/link";
import { getCart } from "../../lib/cartStore";
import { removeFromCartAction, clearCartAction } from "../actions/cartActions";

export default async function CartPage() {
  const items = await getCart();
  const total = items.reduce(
    (s, it) => s + (it.product?.price ?? 0) * it.quantity,
    0
  );

  return (
    <div className="page-shell">
      <div className="glass card" style={{ padding: 26 }}>
        <div className="badge">Your cart</div>
        <h1 className="headline">Ready to check out?</h1>
        <p className="subhead">
          Adjust items, remove what you don&apos;t need, and keep an eye on the
          running total.
        </p>
        <div className="divider" />
        {items.length === 0 ? (
          <div style={{ display: "grid", gap: 12 }}>
            <p style={{ color: "var(--muted)", margin: 0 }}>
              Your cart is empty. Let&apos;s fill it with something good.
            </p>
            <Link
              href="/products"
              className="btn btn-primary"
              style={{ width: "fit-content" }}
            >
              Browse products
            </Link>
          </div>
        ) : (
          <>
            <div className="grid-cards" style={{ marginTop: 8 }}>
              {items.map((item) => {
                const price = (item.product?.price ?? 0).toLocaleString(
                  "en-US",
                  {
                    style: "currency",
                    currency: "USD",
                  }
                );
                return (
                  <div key={item.productId} className="glass card">
                    <div className="pill">
                      <span role="img" aria-label="cart">
                        🛒
                      </span>
                      {item.quantity} in cart
                    </div>
                    <h3 style={{ margin: "10px 0 4px" }}>
                      {item.product?.name ?? "Unknown product"}
                    </h3>
                    <p style={{ color: "var(--muted)", margin: 0 }}>{price}</p>
                    <form
                      action={removeFromCartAction}
                      style={{ marginTop: 16, display: "flex", gap: 10 }}
                    >
                      <input
                        type="hidden"
                        name="productId"
                        value={item.productId}
                      />
                      <button
                        type="submit"
                        className="btn btn-ghost"
                        style={{ width: "100%" }}
                      >
                        Remove
                      </button>
                    </form>
                  </div>
                );
              })}
            </div>
            <div
              className="glass card"
              style={{
                marginTop: 18,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div>
                <p style={{ margin: 0, color: "var(--muted)" }}>Order total</p>
                <h2 style={{ margin: "4px 0" }}>${total.toFixed(2)}</h2>
              </div>
              <form action={clearCartAction}>
                <button type="submit" className="btn btn-primary">
                  Clear cart
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
