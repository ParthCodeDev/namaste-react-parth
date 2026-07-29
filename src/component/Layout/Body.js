import { useState, useEffect } from "react";
import RestroCard from "../FoodLayout/RestroCard";
import API_URLS from "../../utils/constant";
import "./layout.css";

const Body = (props) => {
    const [restroCardData, setRestroCardData] = useState(props.restroData || []);
    const [filterRestroCard, setFilterRestroCard] = useState(props.restroData || []);
    const [searchText, setSearchText] = useState('');

    useEffect(() => {
        if (searchText === '') {
            setFilterRestroCard(restroCardData);
            return;
        }

        const timer = setTimeout(() => {
            const filteredData = restroCardData?.filter(item => {
                return item?.info?.name?.toLowerCase().includes(searchText.toLowerCase());
            });
            console.log('filteredData', filteredData);
            setFilterRestroCard(filteredData);
        }, 200);

        return () => clearTimeout(timer);
    }, [searchText, restroCardData]);

    const handleSearchText = (event) => {
        console.log('Event change', event.target.value);
        setSearchText(event.target.value);
    }

    const renderRestroCardHtmls = () => {
        if (filterRestroCard?.length > 0) {
            return <RestroCard restroCardData={filterRestroCard} />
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
                <input type="text" className="search-bar" placeholder="Search Here..." onChange={handleSearchText} />
            </div>
            <div className="restro-container">
                {renderRestroCardHtmls()}
            </div>
        </div >
    )
}

export default Body;
