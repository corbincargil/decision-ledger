import {
  type RouteConfig,
  index,
  route,
  layout,
} from "@react-router/dev/routes";

export default [
  layout("layouts/public-layout.tsx", [
    index("routes/index.tsx"),
    route("uploads", "routes/uploads.tsx"),
    route("404", "routes/404.tsx"),
    route("*", "routes/catch-all.tsx"),
  ]),
] satisfies RouteConfig;
