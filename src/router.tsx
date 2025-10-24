import { Route, Routes } from "react-router-dom";

import { Loader2Icon } from "lucide-react";
import { lazy, Suspense } from "react";

const Home = lazy(() => import("./pages/Home"));
const History = lazy(() => import("./pages/History"));
const Starred = lazy(() => import("./pages/Starred"));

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
        <Route path="/playground/" element={<Home />} />
      </Routes>
    </Suspense>
  );
}
