import { Suspense } from "react";
import MenuContent from "./MenuContent";
import { ProductGridSkeleton } from "@/components/Skeleton";

function MenuFallback() {
  return (
    <div className="py-20 bg-ink-50">
      <div className="container-sc">
        <ProductGridSkeleton count={8} />
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<MenuFallback />}>
      <MenuContent />
    </Suspense>
  );
}
