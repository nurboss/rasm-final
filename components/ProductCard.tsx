"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <Link href={`/product/${product.id}`} className="group block">
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="aspect-[3/4] overflow-hidden bg-muted">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={600}
            height={800}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-4">
          <span className="text-xs font-medium uppercase tracking-widest text-secondary">
            {product.category}
          </span>

          <h3 className="mt-1 font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          <p className="mt-1 text-base font-semibold text-primary">
            ৳ {product.price.toLocaleString()}
          </p>
        </div>
      </div>
    </Link>
  </motion.div>
);

export default ProductCard;
