import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Products from "./Pages/Products";
import ProductDetail from "./Pages/ProductDetail";
import Docs from "./Pages/Docs";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },

      {
        path: "products",
        element: <Products />,
      },

      {
        path: "products/:productId",
        element: <ProductDetail />,
      },
      {
        path: "docs",
        element: <Docs />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
