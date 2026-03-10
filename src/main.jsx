import { StrictMode, lazy } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import "./index.css";
import { store } from "../redux/store";
import App from "./App.jsx";

const ProductList = lazy(() => import("../components/ProductList.jsx"));
const ProductDetails = lazy(() => import("../components/ProductDetails.jsx"));
const Cart = lazy(() => import("../components/Cart.jsx"));
const Checkout = lazy(() => import("../components/CheckOut.jsx"));
const NotFound = lazy(() => import("../components/NotFound.jsx"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <ProductList /> },
      { path: "product/:id", element: <ProductDetails /> },
      { path: "cart", element: <Cart /> },
      { path: "checkout", element: <Checkout /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);
