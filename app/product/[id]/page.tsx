import { getProduct } from "@/app/actions/products";
import ProductDetails from "@/components/page/productDetails/ProductDetails";
import { notFound } from "next/navigation";

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();
  return (
    <div>
      <ProductDetails product={product} />
    </div>
  );
};

export default Page;
