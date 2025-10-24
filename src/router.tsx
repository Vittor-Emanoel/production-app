import { Route, Routes } from "react-router-dom";

import { Loader2Icon } from "lucide-react";
import { Suspense } from "react";
import { namedLazyLoad } from "./lib/namedLazyLoad";

const { Home } = namedLazyLoad(() => import("./pages/Home"));
const { History } = namedLazyLoad(() => import("./pages/History"));
const { Starred } = namedLazyLoad(() => import("./pages/Starred"));

export function Router() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center gap-2">
          <Loader2Icon />
          carregando...
        </div>
      }
    >
      <Routes>
        <Route path="/playground/history" element={<History />} />
        <Route path="/playground/starred" element={<Starred />} />
        <Route path="/" element={<Home />} />
      </Routes>
    </Suspense>
  );
}
