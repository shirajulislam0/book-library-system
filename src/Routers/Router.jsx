import { createBrowserRouter } from "react-router";
import Root from "../Pages/Root/Root";
import Error404 from "../Pages/ErrorPage/Error404";
import Home from "../Pages/Home/Home";
import About from "../Pages/About";
import Books from "../Pages/Books/Books";
import BookDetails from "../Pages/BookDetails";
 export const router=createBrowserRouter([
  {
    path:"/",
    Component:Root,
    errorElement:<Error404></Error404>,
    children:[
        {
            index:true,
            path:"/",
            loader:()=>fetch('BookData.json'),
            element:<Home></Home>
        },
        {
          path:'/About',
          element:<About></About>
        },
        {
          path:"/BookDetails/:id",
          element:<BookDetails></BookDetails>
        }
        
    ]
  }
])