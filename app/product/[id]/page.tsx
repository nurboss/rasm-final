import ProductDetails from "@/components/page/productDetails/ProductDetails";

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return (
    <div>
      <ProductDetails id={id} />
    </div>
  );
};

export default Page;
