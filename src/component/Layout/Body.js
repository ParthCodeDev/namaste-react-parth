import { useState, useEffect } from "react";
import RestroCard from "../FoodLayout/RestroCard";
import API_URLS from "../../utils/constant";
import "./layout.css";

const Body = () => {
    const [restroCardData, setRestroCardData] = useState([]);

    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
        const res = await fetch(`${API_URLS.BASE_URL}${API_URLS.RESTURANT_LIST}`);
        const result = await res.json();
        const cardsList = result?.data?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
        setTimeout(() => {
            setRestroCardData(cardsList);
        }, 1500)

    }

    const renderRestroCardHtmls = () => {
        if (restroCardData?.length > 0) {
            return <RestroCard restroCardData={restroCardData} />
        }
        else {
            return (
                <>
                    {Array(5).fill("").map((_, index) => (
                        <div key={index} className="shimmer-card">
                            <div className="shimmer-img"></div>
                            <div className="restro-food-info">
                                <div className="shimmer-line shimmer-title"></div>
                                <div className="shimmer-line shimmer-text"></div>
                                <div className="shimmer-line shimmer-text-short"></div>
                                <div className="shimmer-line shimmer-text"></div>
                            </div>
                        </div>
                    ))}
                </>
            )
        }
    }

    return (
        <div className="body">
            <h2>Body Section</h2>
            <div className="search">
                <input type="text" className="search-bar" placeholder="Search Here..." />
            </div>
            <div className="restro-container">
                {renderRestroCardHtmls()}
            </div>
        </div >
    )
}

export default Body;
