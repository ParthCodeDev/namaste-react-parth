import { createBrowserRouter } from "react-router";
import Dashboard from "../pages/Dashboard";
import About from "../pages/About";
import Login from "../pages/Login";
import ErrorPage from "../pages/ErrorPage";
import API_URLS from "../utils/constant";
import AuthComponent from "../component/AuthComponent";

const appRoutes = createBrowserRouter([
    {
        path: "/",
        Component: AuthComponent,
        errorElement: <ErrorPage />,
        children: [
            {
                path: "/",
                Component: Dashboard,

                loader: async () => {
                    const res = await fetch(`${API_URLS.BASE_URL}${API_URLS.RESTURANT_LIST}`);
                    const result = await res.json();
                    const cardsList = result?.data?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
                    return cardsList;
                }

            },
            {
                path: "/dashboard",
                Component: Dashboard
            },
            {
                path: "/about",
                Component: About
            }
        ]
    }
]);


export default appRoutes
