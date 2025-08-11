import Footer from "./Footer"
import Header from "./Header"
import { About } from "../ui/about.tsx"
import { FollowMe } from "./FollowMe.tsx"
const AboutSection = () => {
    return (
        <div>
            <Header />
            <About />
            <FollowMe />
            <Footer />
        </div>
    )
}

export default AboutSection