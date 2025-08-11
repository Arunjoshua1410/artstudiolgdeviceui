import offer1 from "../assets/offer-1.webp";
import offer2 from "../assets/offer-2.webp";
import offer3 from "../assets/offer-3.webp";
import offer4 from "../assets/offer-4.webp";
import offer5 from "../assets/offer-5.webp";
import { FollowMe } from "../components/FollowMe";
import { Murals } from "./Murals";
export const Offer1 = () => {
    return (
        <>
            <div className="mb-50">
                <div className="flex justify-center mt-[104px]">
                    <h1 className="text-[35px] font-bold font-sans"><span className="text-[40px]">O</span>FFER</h1>
                </div>
                <div className="flex mt-[100px] justify-center">
                    <div className="me-[100px]">
                        <img src={offer1} alt="" />
                    </div>
                    <div>
                        <h1 className="font-semibold text-[30px]">{'Painting'.toUpperCase()}</h1>
                        <p className="w-[600px]">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Sem viverra aliquet eget sit amet. In eu mi bibendum neque egestas congue quisque. Metus vulputate eu scelerisque felis imperdiet proin. Quis commodo odio aenean sed. Lorem mollis aliquam ut porttitor leo a. Consectetur purus ut faucibus pulvinar elementum. At risus viverra adipiscing at in. Felis bibendum ut tristique et. Risus nullam eget felis eget nunc lobortis mattis. In fermentum et sollicitudin ac orci phasellus egestas tellus. Cursus vitae congue mauris rhoncus aenean. Amet est placerat in egestas. Praesent tristique magna sit amet purus gravida.
                        </p>
                        <div className="border-b-[0.2px] mt-[30px]">

                        </div>
                        <div className="flex mt-15">
                            <div className="pe-[405px]">
                                <p className="font-bold">Acrylic painting</p>
                                <p className="font-bold">-2000 $</p>
                            </div>
                            <div>
                                <button className="bg-black text-white px-10 py-5 cursor-pointer">Add to Cart</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex mt-[100px]">
                    <div className="flex-3 ms-2 me-6">
                        <img src={offer2} alt="offer2" className="h-[487px] w-[642px]" />
                    </div >
                    <div className="flex-3 me-6">
                        <img src={offer3} alt="offer3" className="h-[384px] w-[486px] mt-25" />
                    </div>
                    <div className="flex-3 me-6 ">
                        <img src={offer4} alt="offer4" className="w-[283px] h-[385px]" />
                    </div>
                    <div className="flex-3">
                        <img src={offer5} alt="offer5" className="h-[487px] w-[439px]" />
                    </div>
                </div>
            </div>
            <Murals />
            <FollowMe />
        </>
    )
}
