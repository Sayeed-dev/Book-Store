import { createBrowserRouter } from "react-router";
import Home from "../pages/Home.jsx";
import Books from "../pages/Books.jsx";
import MainLayout from "../layout/MainLayout.jsx";
import Error from "../pages/Error.jsx";
import BookDetails from "../pages/BookDetails.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/books",
        element: <Books />,
      },
      {
        path: "/BookDetails/:id",
        element: <BookDetails />,
        loader: () => fetch(`/booksData.json`),
      }
    ],
    errorElement: <Error />,
  },
]);
