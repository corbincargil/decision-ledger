import { Suspense, lazy } from "react";
import Loading from "../pages/loading";

const NotFound = lazy(() => import("../pages/not-found"));

export default function CatchAllRoute() {
  return (
    <Suspense fallback={<Loading />}>
      <NotFound />
    </Suspense>
  );
}
