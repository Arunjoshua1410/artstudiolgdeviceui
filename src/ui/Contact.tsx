import Footer from "../components/Footer"
import Header from "../components/Header"
import Contact1 from "../assets/contact1.webp";
import { FollowMe } from "../components/FollowMe";

export const Contact = () => {
    return (
        <>
            <Header />
            <div>
                <div className="mt-[55px]">
                    <h1 className="flex justify-center font-bold text-5xl font-sans">{'Contact'.toUpperCase()}</h1>
                </div>
                <div className="flex justify-center mt-35">
                    <div>
                        <img src={Contact1} alt="Contact1" className="w-[846px] h-[1188px] mt-30px" />
                    </div>
                    <div className="ms-25 mt-15">
                        <h1 className="text-[46px] font-sans">Ready to take your space to the next level?</h1>
                        <p className="mt-[80px]">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. At consectetur lorem donec massa sapien faucibus.
                        </p>
                        <div className="text-2xl mt-[30px]">
                            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
                                <i className="fa-brands fa-instagram me-5 cursor-pointer" ></i>
                            </a>
                            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
                                <i className="fa-brands fa-facebook me-5 cursor-pointer"></i>
                            </a>
                            <a href="https://pl.pinterest.com/" target="_blank" rel="noopener noreferrer">
                                <i className="fa-brands fa-pinterest me-5 cursor-pointer"></i>
                            </a>
                            <a href="https://www.tiktok.com/pl-PL//" target="_blank" rel="noopener noreferrer">
                                <i className="fa-brands fa-tiktok me-5 cursor-pointer"></i>
                            </a>
                        </div>
                        <div className="mt-25 space-y-6 max-w-md">
                            <div className="mb-5">
                                <label className="block text-gray-800 mb-1">Name and Surname</label>
                                <input type="text" className="w-full border-b border-gray-300 focus:outline-none " />
                            </div>
                            <div className="mb-5">
                                <label className="block text-gray-800 mb-1">E-mail</label>
                                <input type="text" className="w-full border-b border-gray-300 focus:outline-none" />
                            </div>
                            <div className="mb-5">
                                <label className="block text-gray-800 mb-1">Message theme:</label>
                                <input type="text" className="w-full border-b border-gray-300 focus:outline-none" />
                            </div>
                            <div className="mb-5">
                                <label className="block text-gray-800 ">Message:</label>
                                <input type="text" className="w-full border-b border-gray-300 focus:outline-none h-50" />
                            </div>
                        </div>
                        <button className="bg-black text-white px-20 py-2 cursor-pointer hover:bg-black-50">SEND</button>
                    </div>
                </div>
            </div>
            <FollowMe />
            <Footer />
        </>
    )
}
