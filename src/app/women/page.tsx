import CategoryLayout from "@/components/CategoryLayout";
import { products, Product } from "@/types/product";

export default function WomenPage() {
  const items = products.filter((p: Product) => p.category === "women");
  return (
    <CategoryLayout 
      title="Royal Women"
      description="Discover the grace of Pakistani silk and intricate hand-crafted embroidery."
      products={items}
      bannerGradient="from-rose-900/60"
    />
  );
}