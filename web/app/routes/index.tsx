import { Suspense, lazy } from "react";
import Loading from "../pages/loading";

const Home = lazy(() => import("../pages/home"));

export default function Index() {
  return (
    <Suspense fallback={<Loading />}>
      <Home />
    </Suspense>
  );
}
