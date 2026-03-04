import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/root-layout";
import { HomePage } from "./components/pages/home-page";
import { MonthPage } from "./components/pages/month-page";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "month/:month", Component: MonthPage },
    ],
  },
]);
