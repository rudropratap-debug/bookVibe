import { RouterProvider } from "react-router/dom";
import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import Error from "./Error/Error";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import BookDetails from "../pages/About/BookDetails/BookDetails";



export const router = createBrowserRouter([
  {
    path: "/",
    // element: <Root></Root>,
    Component:Root,
    errorElement:<Error></Error>,

    children: [
      {
        index: true,
        
        path:"/home",
        Component:Home,
      },
      {
        path:"/about",
        Component:About,
      },
      {
        loader: async()=> await fetch('booksData.json'),
        path:"/bookDetails/:id",
        Component:BookDetails,
      }
    ]
  },
]);