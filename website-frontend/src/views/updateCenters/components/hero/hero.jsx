import { useTranslation } from "react-i18next";
import arrow from "../../../../assets/down-arrow-01.svg";

const Hero = () => {
    const { t, i18n } = useTranslation();

    const isEnglish = i18n.language === "en";

    return (
        <>
            <header className='bg-principle bg-right-top bg-cover'>
                <div className='w-full h-full bg-about-hero px-5'>
                    <div className='grid grid-cols-1 gap-16 px-6 pt-20 bg-geen'></div>
                    <div className='flex flex-col justify-start text-4xl md:text-5xl lg:pl-28 bg-darkorane'>
                        <div className='flex pr-2 mb-0 space-x-4 font-bold text-white'>
                            {/* Conditionally render 'Fayda' only if language is English */}
                            {isEnglish && <div>{t("Fayda")}</div>}
                            <div className='text-green'>{t("Update")}</div>
                            <div>{t("Centers")}</div>
                        </div>
                        {/* Descriptive text aligned directly below the title */}
                        <p className='text-lg text-white mt-2 pl-0 lg:pr-20'>
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: t("Update-Centers"),
                                }}
                                className='text-base'
                            />
                        </p>
                    </div>
                    <div href='#section1' className='flex justify-center pb-3'>
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                const target =
                                    document.querySelector("#section1");
                                const targetPosition =
                                    target.getBoundingClientRect().top +
                                    window.scrollY;
                                const startPosition = window.scrollY;
                                const distance = targetPosition - startPosition;
                                const duration = 800;
                                let start = null;

                                function smoothScroll(timestamp) {
                                    if (!start) start = timestamp;
                                    const progress = timestamp - start;
                                    const easing = progress / duration;
                                    const easedValue =
                                        easing < 1 ? easing * (2 - easing) : 1;
                                    window.scrollTo(
                                        0,
                                        startPosition + distance * easedValue
                                    );

                                    if (progress < duration) {
                                        requestAnimationFrame(smoothScroll);
                                    }
                                }

                                requestAnimationFrame(smoothScroll);
                            }}
                            className='w-fit glossy-button bg-gradient-to-br from-white to-gray-200 border border-white rounded-lg shadow-md px-4 py-2 transition-transform transform hover:scale-105'
                        >
                            <img
                                src={arrow}
                                alt='Down Arrow'
                                className='w-4 h-4'
                            />
                        </button>
                    </div>
                </div>
            </header>
        </>
    );
};

export default Hero;
