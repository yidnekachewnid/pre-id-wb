import React, { useState, useEffect, useRef } from "react";
import Iframe from "react-iframe";

const LazyIframe = ({ url, bgImg, toggleVid }) => {
    const [inViewport, setInViewport] = useState(false);
    const iframeRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setInViewport(true);
                    observer.unobserve(entry.target);
                }
            });
        });

        observer.observe(iframeRef.current);

        return () => {
            observer.disconnect();
        };
    }, []);

    return (
        <div
            className='relative -ml-10 w-[100.5%] h-full col-span-2 row-span-1 text-left hover:cursor-pointer hover:scale-105 z-20 transition-all duration-500'
            onClick={() => toggleVid(url)}
        >
            {/* <div className="absolute w-full h-[550px] ml-10 px-1 -z-20">
        <img
          src={bgImg}
          className="h-full w-full object-cover"
          alt="gallery videos"
        />
      </div> */}
            <div className='flex w-[115%] h-[550px]' ref={iframeRef}>
                {inViewport && (
                    <Iframe
                        url={url}
                        className='w-[100%] h-[100%] flex -z-20 relative'
                        title='YouTube video player'
                        frameBorder='0'
                        allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
                        allowFullScreen
                    />
                )}
            </div>
        </div>
    );
};

export default LazyIframe;
