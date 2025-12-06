"use client";
import Link from "next/link";

const ProductsList = () => {
  return (
    <div>
      <Link href="/products" className="btn btn-primary">
        Go to products
      </Link>
    </div>
  );
};

export default ProductsList;
