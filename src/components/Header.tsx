import { Link } from "react-router-dom";

const Header = () => {
    return (
        <div className="sticky  top-0 z-50 flex pt-3 pb-3 bg-[#EDE9E4] ">
            <div className="flex-2 ms-[204px]">
                <h5 className="font-sans italic text-2xl cursor-pointer text-[30px]">Art Studio</h5>
            </div>
            <div className="flex flex-6 ms-[404px]">
                <p className="me-12 cursor-pointer font-bold text-2xl"><Link to="/">Home</Link></p>
                <p className="me-12 cursor-pointer font-bold text-2xl"><Link to="/about">About</Link></p>
                <p className="me-12 cursor-pointer font-bold text-2xl"><Link to="/offer">Offer</Link></p>
                <p className="me-12 cursor-pointer font-bold text-2xl"><Link to="/blog">Blog</Link></p>
                <p className="me-12 cursor-pointer font-bold text-2xl"><Link to="/contact">Contact</Link></p>
                <i className="fa-solid fa-cart-shopping cursor-pointer mt-1 font-bold text-2xl "></i>
            </div>
        </div>
    )
}

export default Header;