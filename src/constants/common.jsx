import AdminPage from "../components/pages/adminPage/AdminPage";
import HomePage from "../components/homePage/HomePage";
import ProductPage from "../components/pages/productPage/ProductPage";
import ReviewPage from "../components/pages/reviewPage/ReviewPage";
import BasketPage from "../components/pages/basketPage/BasketPage";
import DetailsPage from "../components/pages/details/DetailsPage";

export const navHeader = [
  {
    name: "Product",
    path: "/product",
  },
  {
    name: "Review",
    path: "/review",
  },
  {
    name: "Admin",
    path: "/admin",
  },
];

export const routes = [
  {
    link: "/",
    element: <HomePage />,
  },
  {
    link: "/product",
    element: <ProductPage />,
  },
  {
    link: "/review",
    element: <ReviewPage />,
  },
  {
    link: "/admin",
    element: <AdminPage />,
  },
  {
    link: "/basket",
    element: <BasketPage />,
  },
  {
    link: "/product/:id",
    element: <DetailsPage />,
  },
];
