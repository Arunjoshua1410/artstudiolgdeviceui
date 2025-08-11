import about1 from "../assets/about-1.webp";
import meside1 from "../assets/meside-1.webp";
import meside2 from "../assets/me-side-2.webp";
export const About = () => {
    return (
        <>
            <div className="flex m-[50px]">
                <div className="flex flex-1/6">
                    <img src={about1} alt="about1" className="h-[708px] w-[590px]" />
                </div>
                <div className="flex flex-1/6 flex-col mt-[200px]">
                    <div>
                        <h1 className="font-bold text-3xl font-serif">About me</h1>
                    </div>
                    <div>
                        <p className="w-[500px] mt-20">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Sem viverra aliquet eget sit amet. In eu mi bibendum neque egestas congue quisque. Metus vulputate eu scelerisque felis imperdiet proin. Quis commodo odio aenean sed. Lorem mollis aliquam ut porttitor leo a. Consectetur purus ut faucibus pulvinar elementum. At risus viverra adipiscing at in. Felis bibendum ut tristique et. Risus nullam eget felis eget nunc lobortis mattis. In fermentum et sollicitudin ac orci phasellus egestas tellus. Cursus vitae congue mauris rhoncus aenean. Amet est placerat in egestas. Praesent tristique magna sit amet purus gravida.
                        </p>
                    </div>
                </div>
            </div>
            <div className="flex justify-center">
                <div className="w-[400px] me-20">
                    <p>Lectus sit amet est placerat in. Etiam dignissim diam quis enim lobortis scelerisque fermentum dui. Non curabitur gravida arcu ac tortor dignissim convallis aenean. Bibendum at varius vel pharetra vel turpis. Molestie ac feugiat sed lectus vestibulum mattis ullamcorper velit. Consectetur libero id faucibus nisl tincidunt eget nullam non nisi. Phasellus egestas tellus rutrum tellus. Cursus metus aliquam eleifend mi in nulla posuere. Interdum varius sit amet mattis vulputate enim. Neque vitae tempus quam pellentesque nec nam aliquam sem et. Aenean euismod elementum nisi quis eleifend quam. Nunc sed velit dignissim sodales. Morbi tincidunt ornare massa eget egestas purus. Eu non diam phasellus vestibulum lorem sed risus. Porttitor eget dolor morbi non. Scelerisque in dictum non consectetur. Ut enim blandit volutpat maecenas volutpat. Dictum at tempor commodo ullamcorper a lacus vestibulum sed arcu. Amet risus nullam eget felis eget. Sem nulla pharetra diam sit amet nisl suscipit adipiscing.</p>
                    <p className="pt-5">
                        Id consectetur purus ut faucibus pulvinar elementum integer enim. Et netus et malesuada fames ac. Eros donec ac odio tempor orci. Ornare arcu dui vivamus arcu felis bibendum ut tristique et. Sed velit dignissim sodales ut eu sem integer vitae justo. Amet purus gravida quis blandit turpis cursus in. Arcu cursus euismod quis viverra nibh cras pulvinar mattis nunc. Magna sit amet purus gravida quis blandit turpis cursus in. Vitae congue eu consequat ac felis. Quis enim lobortis scelerisque fermentum dui faucibus in ornare. Enim sed faucibus turpis in eu. Erat velit scelerisque in dictum non consectetur a erat. Pellentesque eu tincidunt tortor aliquam nulla facilisi cras. Ac turpis egestas maecenas pharetra. Volutpat blandit aliquam etiam erat velit.
                    </p>
                </div>
                <div>
                    <img src={meside1} alt="" className="ms-70" />
                    <img src={meside2} alt="" />
                </div>
            </div>
        </>
    )
}
