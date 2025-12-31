import React, { useEffect } from "react";
import { useMediaQuery } from "react-responsive";
import Hero from "./components/hero";
import Body from "./components/body";
import SmallFooter from "../../components/footer/smallFooter";


const ResendHelp = () => {
    const isDesktopOrLaptop = useMediaQuery({
        query: "(min-width: 1224px)",
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    return (
    
        <div>
            <Hero />
            <Body />

            <SmallFooter />
        </div>
    );
};

export default ResendHelp;
