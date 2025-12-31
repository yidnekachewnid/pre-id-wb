import React, { useState, useEffect } from "react";
import Footer from "../../components/footer/footer";
import HeroLandingPage from "../about/components/hero/heroLandingPage";
import Partners from "./components/partners/partners";
import Registrations from "./components/registrations/registrations";
import Ecosystem from "./components/Ecosystem/Ecosystem";
import { useDispatch } from "react-redux";
import OverlayedPrinciple from "../about/components/history/OverlayedPrinciple";
import Vacancy from "./components/Vacancy/vacancy";
import { getPartnersList } from "../../redux/actions";
import LoadingSpinner from "../../components/loadingSpinner/loadingSpinner";

function AboutPage() {
    const dispatch = useDispatch();
    const [isLoading, setIsLoading] = useState(true);

    const [citizen, setCitizen] = useState(true);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    useEffect(() => {
        // const timer = setTimeout(() => {
        //   setIsLoading(false);
        // }, 10000);

        // Group the dispatch calls based on their functionality
        const dataDispatches = [dispatch(getPartnersList())];

        // Execute the dispatch calls in parallel
        Promise.all(dataDispatches)
            .then(() => {
                setIsLoading(false);
                // Do something after all the dispatch calls have completed
            })
            .catch((error) => {
                // Handle any errors that occur during the dispatch calls
            });

        // return () => {
        //   clearTimeout(timer);
        // };
    }, [dispatch]);

    return (
        <>
            {isLoading ? (
                <LoadingSpinner />
            ) : (
                <>
                    <HeroLandingPage citizen={citizen} />

                    <OverlayedPrinciple />
                    {/* <History list={historyList} /> */}

                    <Ecosystem />
                    <Registrations />
                    <Vacancy />
                    <Partners />
                    <Footer />
                </>
            )}
        </>
    );
}

export default AboutPage;
