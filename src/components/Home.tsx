import Footer from "./Footer"
import Header from "./Header"

import { AboutMe } from "./AboutMe";
import { MyPassions } from "./MyPassions";
import { Blog } from "./Blog";
import { Contact } from "./Contact";
import { FollowMe } from "./FollowMe";
import Welcome from "./Welcome";
export const Home = () => {
    return (
        <>
            <Header />
            <Welcome />
            <AboutMe />
            <MyPassions />
            <Blog />
            <Contact />
            <FollowMe />
            <Footer />
        </>
    )
}
