import HeroLandingPage from "./components/hero/heroLandingPage";
import SmallFooter from "../../components/footer/smallFooter";

import { useEffect } from "react";
import Body from "./components/body/body";
const Mesob = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <HeroLandingPage />
            <Body />
            <SmallFooter />
        </>
    );
};
export default Mesob;
