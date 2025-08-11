import home2 from "../assets/home-2.webp";

export const AboutMe = () => {
    return (
        <div className="flex mt-50 ms-70">
            <div className="flex-4">
                <img src={home2} alt="" />
            </div>
            <div className="w-[300px] flex-2 me-100 mb-10">
                <p className="text-[48px] font-sans mt-20 mb-10">ABOUT ME</p>
                <p className="mb-10">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Sem viverra aliquet eget sit amet. In eu mi bibendum neque egestas congue quisque. Metus vulputate eu scelerisque felis imperdiet proin. Quis commodo odio aenean sed. Lorem mollis aliquam ut porttitor leo a. Consectetur purus ut faucibus pulvinar elementum. At risus viverra adipiscing at in. Felis bibendum ut tristique et. Risus nullam eget felis eget nunc lobortis mattis. In fermentum et sollicitudin ac orci phasellus egestas tellus. Cursus vitae congue mauris rhoncus aenean. Amet est placerat in egestas. Praesent tristique magna sit amet purus gravida.</p>
                <button className="bg-black
                text-white cursor-pointer p-5">Find Out More</button>
            </div>
        </div>
    )
}
