import React from "react"
import ReactDOM from "react-dom/client"
import "./index.css";

const imageUrl = new URL(
  './assets/Images/pakvan.png?as=webp&width=250',
  import.meta.url
);

const foodImage = new URL(
  './assets/Images/veggieBurger.jpg',
  import.meta.url
);


const Header = () => {
  return (
    <div className="header">
      <div className="logo">
        <img src={imageUrl} alt="logo" className="logo-item" />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  )
}

const RestroCard = () => {
  return (
    <div className="restro-card">
      <div className="retro-card-food-img-container">
        <img src={foodImage} alt="Veggie Burger" className="restro-food-img" />
      </div>
      <div className="restro-food-info">
        <h3>Jai Bhavani Vadapau</h3>
        <h4>4.2</h4>
        <h4>Cafe</h4>
        <h4>Chandkheda</h4>
      </div>
    </div>
  )
}


const Body = () => {
  return (
    <div className="body">
      <h2>Body Section</h2>
      <div className="search">
        <input type="text" className="search-bar" placeholder="Search Here..." />
      </div>
      <div className="restro-container">
        <RestroCard />
      </div>
    </div >
  )
}

const Footer = () => {
  return (
    <div className="footer">
      <h1>Footer</h1>
    </div>
  )
}

const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Body />
      <Footer />
    </div>
  )
}

const rootDomElement = document.getElementById('root');
const reactRootElement = ReactDOM.createRoot(rootDomElement)
reactRootElement.render(<AppLayout />)