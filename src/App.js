import { RouterProvider } from "react-router";
import ReactDOM from "react-dom/client"
import appRoutes from "./routes/AppRouters"


const AppLayout = () => {
  return (
    <RouterProvider router={appRoutes} />
  )
}

const rootDomElement = document.getElementById('root');
const reactRootElement = ReactDOM.createRoot(rootDomElement)
reactRootElement.render(<AppLayout />)