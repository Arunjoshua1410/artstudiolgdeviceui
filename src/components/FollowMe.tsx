import cat1 from "../assets/cat-1.webp";
import cat2 from "../assets/cat-2.webp";
import cat3 from "../assets/cat-3.webp";
import cat4 from "../assets/cat-4.webp";
export const FollowMe = () => {
    return (
        <>
            <div className="mt-[40px] mb-[40px]">
                <div className="flex justify-center">
                    <h1 className="text-[40px] font-bold w-80 mb-[20px]">Follow me on instagram</h1>
                </div>
                <div className="flex justify-center items-center">
                    <p className="text-[30px]">
                        @artstudio
                    </p>
                </div>
                <div className="text-3xl flex justify-center mt-[30px]">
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
            </div>
            <div className="flex">
                <div>
                    <img src={cat1} alt="cat1" className="cursor-pointer transform transition-transform duration-300 hover:scale-110" />
                </div>
                <div>
                    <img src={cat2} alt="cat2" className="cursor-pointer transform transition-transform duration-300 hover:scale-110" />
                </div>
                <div>
                    <img src={cat3} alt="cat3" className="cursor-pointer transform transition-transform duration-300 hover:scale-110" />
                </div>
                <div>
                    <img src={cat4} alt="cat4" className="cursor-pointer transform transition-transform duration-300 hover:scale-110" />
                </div>
            </div>
        </>

    )
}
