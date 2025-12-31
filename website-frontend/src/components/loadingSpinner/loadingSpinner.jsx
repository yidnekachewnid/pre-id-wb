import { React, useEffect, useState } from "react";
import Landing from "../../views/landing/landing";
import loadingGif from "../../assets/fingerprint.gif";

const LoadingSpinner = (children) => {
    const [isLoading, setIsLoading] = useState(true);
    // useEffect(() => {
    //     const timer = setTimeout(() => {
    //         setIsLoading(false);
    //     }, 5000);

    //     return () => {
    //         clearTimeout(timer);
    //     };
    // }, []);

    if (isLoading) {
        return (
            <div className='bg-[#FCFCFF] flex items-center justify-center h-screen w-full'>
                <img
                    src={loadingGif}
                    alt='wait until the page loads'
                    className='h-48'
                />
            </div>
        );
    }
    // return <Landing />;
};

export default LoadingSpinner;
