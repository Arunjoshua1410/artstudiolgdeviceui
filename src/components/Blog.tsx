import post from "../assets/post-1.webp";
export const Blog = () => {
    return (
        <div >
            <div>
                <h1 className="flex justify-center mt-[40px] font-bold text-[45px]">BLOG</h1>
            </div>
            <div className="flex justify-center mt-25">

                <div>
                    <img src={post} alt="" className="w-[800px] " />
                </div>
                <div className="bg-[#BAAA96]">
                    <p className="text-[50px] text-white font-serif w-[380px] ps-8">{'What to keep in mind when creating a visual brand identity?'.toUpperCase()}</p>
                    <p className="text-white w-[500px] ps-8">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. At consectetur lorem donec massa sapien faucibus.
                    </p>
                    <button className="bg-black text-white py-5 px-15 text-[20px] mt-10 ms-8 cursor-pointer">
                        Read More
                    </button>
                </div>
            </div>
            <div className="flex justify-center mt-[25px] mb-15">
                <button className="bg-black text-white px-10 py-5 text-2xl cursor-pointer">See More</button>
            </div>
        </div>
    )
}
