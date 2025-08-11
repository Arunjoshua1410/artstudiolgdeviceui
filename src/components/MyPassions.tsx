import passion1 from "../assets/passion-1.webp";
import passion2 from "../assets/passion-2.webp";
import passion3 from "../assets/passion-3.webp";
export const MyPassions = () => {
    return (
        <div className="bg-black text-white pb-[50px]">
            <div>
                <h1 className="text-[64px] flex justify-center items-center">My passions</h1>
            </div>
            <div className="flex mt-10 pb-[20px]">
                <div className="flex-3 ms-[200px]">
                    <img src={passion1} alt="Painting" />
                    <p className="text-4xl mt-8 ms-20">{'Painting'.toUpperCase()}</p>
                </div>
                <div className="flex-3">
                    <img src={passion2} alt="Murals" />
                    <p className="text-4xl mt-8 ms-20">{'Murals'.toUpperCase()}</p>
                </div>
                <div className="flex-3">
                    <img src={passion3} alt="Drawing" />
                    <p className="text-4xl mt-8 ms-20">{'Drawing'.toUpperCase()}</p>
                </div>
            </div>
        </div>
    )
}
