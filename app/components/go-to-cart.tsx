"use client";
import Link from "next/link";

const GoToCart = () => {
  return (
    <div className="mx-5">
      <Link href="/cart" className="btn btn-ghost">
        Go to cart
      </Link>
    </div>
  );
};

export default GoToCart;
