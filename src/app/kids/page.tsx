import CategoryLayout from "@/components/CategoryLayout";
import { products, Product } from "@/types/product";

export default function KidsPage() {
  const items = products.filter((p: Product) => p.category === "kids");
  return (
    <CategoryLayout 
      title="Junior Icons"
      description="Traditional elegance for the little ones. Comfortable, stylish, and vibrant."
      products={items}
      bannerGradient="from-amber-800/60"
    />
  );
}