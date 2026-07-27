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
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact Us</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    )
}

export default Header

