import HeroLandingPage from "./components/hero/heroLandingPage";
import { useMediaQuery } from "react-responsive";
import News from "./components/newss/News";
import NewsMobile from "./components/newss/Newsmobile";
import SmallFooter from "../../components/footer/smallFooter";
import Allevents from "./components/events/allevents";

import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import {
    getEventsList,
    getNewsListPaginated,
} from "../../redux/actions";
import Updates from "./components/updates/Updates";
import LoadingSpinner from "../../components/loadingSpinner/loadingSpinner";

const Media = () => {
    const dispatch = useDispatch();
    const [isLoading, setIsLoading] = useState(true);
    const isDesktopOrLaptop = useMediaQuery({
        query: "(min-width: 1224px)",
    });
    // const setTopNews = () => {
    //   newsList.map((listItem, index) => {
    //     if (listItem.pin == 1) {
    //       topList.push(index);
    //     }
    //   });
    // };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    useEffect(() => {
        // const timer = setTimeout(() => {
        //   setIsLoading(false);
        // }, 10000);

        // Group the dispatch calls based on their functionality
        const dataDispatches = [
            dispatch(getNewsListPaginated(1, 3, "")),
            dispatch(getEventsList()),
            // dispatch(getTopNewsList()),
        ];

        // Execute the dispatch calls in parallel
        Promise.all(dataDispatches)
            .then(() => {
                setIsLoading(false);
                // Do something after all the dispatch calls have completed
            })
            .catch(() => {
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
                    <HeroLandingPage />

                    {isDesktopOrLaptop ? <News /> : <NewsMobile />}

                    <Updates />

                    <Allevents type='All' />

                    <SmallFooter />
                </>
            )}
        </>
    );
};
export default Media;
