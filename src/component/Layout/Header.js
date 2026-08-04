import { Link } from "react-router";

const imageUrl = new URL(
    '../../assets/Images/pakvan.png?as=webp&width=250',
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
                    <li><Link to="/dashboard">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/login">Contact Us</Link></li>
                    <li><Link to="/cart">Cart</Link></li>
                </ul>
            </div>
        </div>
    )
}

export default Header

