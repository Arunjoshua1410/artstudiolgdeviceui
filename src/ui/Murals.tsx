
import murals1 from "../assets/murals1.webp";
import MuralPicture from "../assets/muralpicture.webp";
import mural1 from "../assets/mural1.webp";
import mural2 from "../assets/mural2.webp";
import mural3 from "../assets/mural3.webp";
import mural4 from "../assets/mural4.webp";
export const Murals = () => {
    return (
        <>
            <div className="flex justify-center bg-[#EDE9E4] pt-[100px] ">
                <div>
                    <div className="me-[100px]">
                        <h1 className="font-bold text-[30px] pb-[50px]">Murals</h1>
                        <p className="w-[600px] pb-[30px]">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Sem viverra aliquet eget sit amet. In eu mi bibendum neque egestas congue quisque. Metus vulputate eu scelerisque felis imperdiet proin. Quis commodo odio aenean sed. Lorem mollis aliquam ut porttitor leo a. Consectetur purus ut faucibus pulvinar elementum. At risus viverra adipiscing at in. Felis bibendum ut tristique et. Risus nullam eget felis eget nunc lobortis mattis. In fermentum et sollicitudin ac orci phasellus egestas tellus. Cursus vitae congue mauris rhoncus aenean. Amet est placerat in egestas. Praesent tristique magna sit amet purus gravida.
                        </p>
                    </div>
                    <div className="border-b-[1px]">

                    </div>
                    <div className="flex mt-8 mb-[40px]">
                        <div className="me-[180px]">
                            <p className="font-bold font-sans">1 m² of wall painting </p>
                            <p className="font-bold font-sans">-300 $</p>
                        </div>
                        <div>
                            <button className="bg-black text-white px-10 py-5 cursor-pointer">Add To Cart</button>
                        </div>
                    </div>
                </div>
                <div>
                    <img src={murals1} alt="murals1" />
                </div>
            </div>
            {/* Picture */}
            <div className="flex mt-[100px] justify-center mb-10">
                <div className="me-[100px]">
                    <img src={MuralPicture} alt="" />
                </div>
                <div>
                    <h1 className="font-semibold text-[30px]">{'PICTURE'.toUpperCase()}</h1>
                    <p className="w-[600px]">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Sem viverra aliquet eget sit amet. In eu mi bibendum neque egestas congue quisque. Metus vulputate eu scelerisque felis imperdiet proin. Quis commodo odio aenean sed. Lorem mollis aliquam ut porttitor leo a. Consectetur purus ut faucibus pulvinar elementum. At risus viverra adipiscing at in. Felis bibendum ut tristique et. Risus nullam eget felis eget nunc lobortis mattis. In fermentum et sollicitudin ac orci phasellus egestas tellus. Cursus vitae congue mauris rhoncus aenean. Amet est placerat in egestas. Praesent tristique magna sit amet purus gravida.
                    </p>
                    <div className="border-b-[0.2px] mt-[30px]">
                        <img src="" alt="" />
                    </div>
                    <div className="flex mt-15">
                        <div className="pe-[405px]">
                            <p className="font-bold">Drawing with</p>
                            <p className="font-bold">crayons or charcoal</p>
                            <p className="font-bold">-300 $</p>
                        </div>
                        <div>
                            <button className="bg-black text-white px-10 py-5 cursor-pointer">Add to Cart</button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex">
                <div className="me-5">
                    <img src={mural1} alt="mural1" className="w-[487px] h-[642px] " />
                </div>
                <div className="me-5">
                    <img src={mural2} alt="mural2" className="h-[384px] w-[486px] mt-60" />
                </div>
                <div className="me-5">
                    <img src={mural3} alt="mural3" className="w-[283px] h-[385px]" />
                </div>
                <div>
                    <img src={mural4} alt="mural4" className="h-[487px] w-[439px] mt-20" />
                </div>
            </div>

        </>
    )
}
