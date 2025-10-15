import { Suspense, lazy } from "react";
import Loading from "../pages/loading";

const Uploads = lazy(() => import("../pages/uploads"));

export default function UploadsRoute() {
  return (
    <Suspense fallback={<Loading />}>
      <Uploads />
    </Suspense>
  );
}
