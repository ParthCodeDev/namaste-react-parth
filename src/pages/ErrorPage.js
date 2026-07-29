import { useRouteError } from "react-router";
import Header from "../component/Layout/Header";
import Footer from "../component/Layout/Footer";

const ErrorPage = () => {
    const error = useRouteError();
    console.log('error', error);
    return (
        <>
            <Header />
            <h1>Error Page</h1>
            <h2>{error?.status} - {error.statusText}</h2>
            <Footer />
        </>
    )
}


export default ErrorPage;