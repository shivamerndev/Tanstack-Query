import { createBrowserRouter, Outlet } from "react-router-dom";
import Home from "../pages/Home";
import CreatePost from "../pages/CreatePost";

export const routes = createBrowserRouter([
     {
         path: "/",
         element: <Home />
     },
     {
         path: "/create",
         element: <CreatePost />
     }
 ])

const App = () => {

    return (
        <div>
            <Outlet/>
        </div>
    )
}

export default App;
