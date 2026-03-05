import ProductList from "@/components/ui/shared/product/product-list";
import { getLatestProducts } from "@/lib/actions/product-actions";

const HomePage = async () => {
  const lastestProducts = await getLatestProducts();
  return (
    <div className="max-w-7xl mx-auto px-4">
      <ProductList data={lastestProducts} title="Newest Arrivals" />
    </div>
  );
};

export default HomePage;
