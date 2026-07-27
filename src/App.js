import React, { useEffect, useState } from "react"
import ReactDOM from "react-dom/client"
import Header from "./component/Layout/Header";
import Footer from "./component/Layout/Footer";
import Body from "./component/Layout/Body"
import "../index.css";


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