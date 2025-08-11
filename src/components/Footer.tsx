const Footer = () => {
    return (
        <>

            <div className="flex pt-3  bg-[#EDE9E4] ">
                <div className="flex bg-[#202020] text-white pt-10  w-[100%]">
                    <div className="flex flex-col flex-4 ps-[32px]">
                        <p className="pb-3 text-2xl cursor-pointer hover:text-amber-100">MAIN</p>
                        <p className="pb-3 text-2xl cursor-pointer hover:text-amber-100">ABOUT ME</p>
                        <p className="pb-3 text-2xl cursor-pointer hover:text-amber-100">OFFER</p>
                        <p className="pb-3 text-2xl cursor-pointer hover:text-amber-100">BLOG</p>
                        <p className="pb-3 text-2xl cursor-pointer hover:text-amber-100">CONTACT</p>
                    </div>
                    <div className=" flex flex-row text-5xl flex-4 justify-center ms-[200px]">
                        <h1 className="font-sans italic">Art Studio</h1>
                    </div>
                    <div className="flex flex-col flex-4 ms-[280px] me-50">
                        <p>Art Studio</p>
                        <p>artstudio@gmail.com</p>
                    </div>
                </div>
                <br />

            </div>
            <div className="bg-[#202020] text-white    flex justify-center">
                <p className="text-2xl">A website created by <span className="text-red-500">Arunpandiyan &copy;</span>,Role <span className="text-green-500">Web Developer</span>,His Motivation To Become a Full stack web developer</p>
            </div>

        </>
    )
}

export default Footer