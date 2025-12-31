import React, { useState, useEffect } from "react";

import HeroLandingPage from "../idServices/components/hero/heroLandingPage";
import FooterService from "../../components/footer/footer";
import Idandmobile from "./components/cardprint/cardprint";
import Getfayda from "./components/getfayda/getfayda";
import Updatenumber from "./components/updatenumber/updatenumber";
import Faydaapp from "./components/faydaapp/faydaapp";
import GetHelp from "./components/help/help";
import { useLocation, useNavigate } from "react-router";

function IdServices() {
    const [citizen, setCitizen] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();
    const handleScrollTo = async () => {
        const element = document.getElementById("mobile-app-section");

        location.pathname === "/faydamobile"
            ? element.scrollIntoView({ behavior: "smooth" }).then()
            : window.scrollTo(0, 0);
    };

    useEffect(() => {
        const performScrollAndNavigate = async () => {
            await handleScrollTo();
        };

        performScrollAndNavigate();
    }, [navigate]);

    return (
        <>
            <HeroLandingPage citizen={citizen} />

            <Getfayda id={"get-no"} />
            <Idandmobile />
            <GetHelp />
            <Updatenumber id={"update-no"} />
            <Faydaapp />
            <FooterService />
        </>
    );
}

export default IdServices;
