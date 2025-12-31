import React from "react";
import { useMediaQuery } from "react-responsive";

import TopBar from "../../../../components/navbar/navbar";
import Sidebar from "../../../../components/sidebar/sidebar";
import Hero from "./hero";
import HeroMobile from "./heromobile";

const HeroLandingPage = ({ citizen, title, news }) => {
    const isDesktopOrLaptop = useMediaQuery({
        query: "(min-width: 1224px)",
    });

    return (
        <>
            {isDesktopOrLaptop ? (
                <TopBar viewState={citizen ? "citizen" : "stakeholder"} />
            ) : (
                <Sidebar />
            )}
            {isDesktopOrLaptop ? <Hero citizen={citizen} /> : <HeroMobile />}
        </>
    );
};

export default HeroLandingPage;
