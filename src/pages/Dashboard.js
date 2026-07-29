import { useLoaderData } from "react-router";
import Body from "../component/Layout/Body"
import "../../index.css"


const Dashboard = (props) => {
    const restroData = useLoaderData() || []
    console.log('props', {
        restroData,
        props

    })
    return (
        <div className="app">
            <Body restroData={restroData} />

        </div>
    )
}

export default Dashboard