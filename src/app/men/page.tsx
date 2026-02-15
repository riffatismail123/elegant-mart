import CategoryLayout from "@/components/CategoryLayout";
import { products, Product } from "@/types/product";

export default function MenPage() {
  const items = products.filter((p: Product) => p.category === "men");
  return (
    <CategoryLayout 
      title="Elite Men"
      description="Heritage meets modern tailoring. Explore our curated Sherwanis and Footwear."
      products={items}
      bannerGradient="from-teal-900/60"
    />
  );
}