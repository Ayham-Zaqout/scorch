import { Suspense } from "react";
import MenuContent from "./MenuContent.jsx";
export default function MenuPage() {
    return (
        <Suspense fallback={<div className="py-20 text-center">Loading menu...</div>}>
            <MenuContent />
        </Suspense>
    );
}