import Footer from "../components/Footer"
import Header from "../components/Header"
import post1 from "../assets/post-1.webp";
import blog2 from "../assets/blog-2.webp";
import blog3 from "../assets/blog-3.webp";
import { FollowMe } from "../components/FollowMe";
export const BlogSection = () => {
    return (
        <>
            <Header />
            <div>
                <div className="flex justify-center mt-25">
                    <h1 className="font-bold text-4xl">{'Blog'.toUpperCase()}</h1>
                </div>
                <div className="flex mt-25 justify-center">
                    <div>
                        <img src={post1} alt="" className="w-[600px] h-[600px]" />
                    </div>
                    <div className="bg-[#BAAA96] text-white font-bold ps-15 pt-35 w-[600px] h-[600px]">
                        <h1 className="text-3xl font-sans w-[280px] mb-10">
                            {'What to keep in mind when creating a visual brand identity?'.toUpperCase()}
                        </h1>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. At consectetur lorem donec massa sapien faucibus.
                        </p>
                        <button className="bg-black text-white px-10 py-5 mt-8 cursor-pointer">Read More</button>
                    </div>
                </div>
                <div className="flex mt-25 justify-center">
                    <div>
                        <img src={blog2} alt="" className="w-[600px] h-[600px]" />
                    </div>
                    <div className="bg-[#BAAA96] text-white font-bold ps-15 pt-35 w-[600px] h-[600px]">
                        <h1 className="text-3xl font-sans w-[350px] mb-10">
                            {'The magic of colors, or the speech and importance of colors in marketing'.toUpperCase()}
                        </h1>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. At consectetur lorem donec massa sapien faucibus.
                        </p>
                        <button className="bg-black text-white px-10 py-5 mt-8 cursor-pointer">Read More</button>
                    </div>
                </div>
                <div className="flex mt-25 justify-center mb-10">
                    <div>
                        <img src={blog3} alt="" className="w-[600px] h-[600px]" />
                    </div>
                    <div className="bg-[#BAAA96] text-white font-bold ps-15 pt-35 w-[600px] h-[600px]">
                        <h1 className="text-3xl font-sans w-[350px] mb-10">
                            {'Abstract painting, to understand or to experience?'.toUpperCase()}
                        </h1>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. At consectetur lorem donec massa sapien faucibus.
                        </p>
                        <button className="bg-black text-white px-10 py-5 mt-8 cursor-pointer">Read More</button>
                    </div>
                </div>
            </div>
            <FollowMe />
            <Footer />
        </>
    )
}
