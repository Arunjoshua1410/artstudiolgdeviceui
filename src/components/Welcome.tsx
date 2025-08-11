import home1 from "../assets/home1.png";
const Welcome = () => {
    return (
        <div className="flex  bg-[#EDE9E4]">
            <div className="flex-8 justify-center mt-50 ms-50">
                <h2 className="text-[30px]  font-bold w-80">Welcome to my world, where I create beautiful things</h2>
                <p className="w-115 pt-5">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. At consectetur lorem donec massa sapien faucibus</p>
                <button className="bg-black mt-8 text-white px-4 py-2  hover:bg-black-500 cursor-pointer">Find Out More</button>
            </div>
            <div className="flex flex-8 mt-30">
                <img src={home1} alt="" className="h-[660px]" />
            </div>
        </div>
    )
}
export default Welcome;