import { useEffect, useState } from "react";

const foodImage = new URL(
    '../../assets/Images/veggieBurger.jpg',
    import.meta.url
);


/**
 * Render the card layout for the food app
 * @param {*} props 
 * @returns 
 */
const RestroCard = (props) => {
    const restroCardData = props.restroCardData
    console.log('restroCardData', restroCardData)

    const renderTheRestroCard = () => {
        return restroCardData.map((item, index) => {
            const { name, cuisines, avgRating, locality } = item?.info || {}
            return (
                <div className="restro-card" key={`${name}-${index}`}>
                    <div className="retro-card-food-img-container">
                        <img src={foodImage} alt="Veggie Burger" className="restro-food-img" />
                    </div>
                    <div className="restro-food-info">
                        <h3>{name}</h3>
                        <h4>{avgRating}</h4>
                        <h4>{cuisines}</h4>
                        <h4>{locality}</h4>
                    </div>
                </div>
            )
        })
    }

    return (
        <>
            {renderTheRestroCard()}
        </>
    )

}

export default RestroCard