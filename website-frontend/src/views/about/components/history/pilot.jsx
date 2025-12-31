import React from "react";
import { useMediaQuery } from "react-responsive";
import { Animate } from "../../../../hooks/animations";
import { useTranslation } from "react-i18next";

const Pilot = () => {
    const isDesktopOrLaptop = useMediaQuery({
        query: "(min-width: 1224px)",
    });
    const { t } = useTranslation();
    return (
        <>
            {isDesktopOrLaptop ? (
                <div className='flex flex-col items-center justify-center w-full pb-2 md:pb-0 pt-16 max-[768px]:pt-0  backdrop-brightness-95'>
                    <Animate.FadeUp>
                        <div className='flex mb-8 text-4xl md:text-5xl'>
                            <h1 className='pb-1 font-extrabold text-MetallicBlue '>
                                {" "}
                                {t("about-pilot-reg")}{" "}
                            </h1>
                        </div>
                    </Animate.FadeUp>

                    <Animate.FadeUp>
                        <div
                            className={
                                isDesktopOrLaptop
                                    ? "text-2xl text-MetallicBlue text-center px-44  w-full"
                                    : "text-MetallicBlue text-center text-lg  w-full"
                            }
                        >
                            <p>{t("about-pilot-reg-text")}</p>
                        </div>
                    </Animate.FadeUp>

                    <div
                        className={
                            isDesktopOrLaptop
                                ? " relative flex justify-between w-full bottom-9"
                                : "relative flex flex-col rotate-90 justify-between bottom-20 mb-48 mt-4"
                        }
                    >
                        <div className='relative flex justify-between w-10/12 h-1 mt-48 mb-32 bg-MetallicBlue mx-60'>
                            <div className='relative w-8 h-8 -m-3 rounded-full bg-green'></div>
                            <p
                                className={
                                    isDesktopOrLaptop
                                        ? "absolute top-10 -left-12 font-normal text-xl text-MetallicBlue text-center"
                                        : "absolute -left-14 top-16 -rotate-90 font-medium text-xl text-MetallicBlue text-center"
                                }
                            >
                                1{t("about-pilot-million")} <br />{" "}
                                {t("about-pilot-reg-2")}
                            </p>

                            <div className='relative bottom-10'>
                                <h2 className='relative text-xl font-extrabold bottom-16 text-MetallicBlue'>
                                    2022
                                </h2>
                                <div className='absolute h-px rotate-90 bg-green w-14 bottom-1 -left-3'></div>
                                <div className='relative w-3 h-3 rounded-full bottom-14 left-2 bg-green'></div>
                                <div className='relative w-8 h-8 rounded-full bottom-3 bg-green'></div>
                                <p
                                    className={
                                        isDesktopOrLaptop
                                            ? "absolute -left-9 top-20 font-normal text-xl text-MetallicBlue text-center"
                                            : "absolute -left-10 top-28 -rotate-90 font-medium text-xl text-MetallicBlue text-center"
                                    }
                                >
                                    {" "}
                                    3{t("about-pilot-million")}
                                    <br /> {t("about-pilot-reg-2")}
                                </p>
                            </div>

                            <div className='relative bottom-10'>
                                <h2 className='relative text-xl font-extrabold bottom-16 text-MetallicBlue'>
                                    2023
                                </h2>
                                <div className='absolute h-px rotate-90 bg-green w-14 bottom-1 -left-3'></div>
                                <div className='relative w-3 h-3 rounded-full bottom-14 left-2 bg-green'></div>
                                <div className='relative w-8 h-8 rounded-full bottom-3 bg-green'></div>
                                <p
                                    className={
                                        isDesktopOrLaptop
                                            ? "absolute -left-9 top-20 font-normal text-xl text-MetallicBlue text-center"
                                            : "absolute -left-9 top-28 -rotate-90 font-medium text-xl text-MetallicBlue text-center"
                                    }
                                >
                                    {" "}
                                    6{t("about-pilot-million")} <br />{" "}
                                    {t("about-pilot-reg-2")}
                                </p>
                            </div>

                            <div className='relative bottom-10'>
                                <h2 className='relative text-xl font-extrabold bottom-16 text-MetallicBlue'>
                                    2024
                                </h2>
                                <div className='absolute h-px rotate-90 bg-green w-14 bottom-1 -left-3'></div>
                                <div className='relative w-3 h-3 rounded-full bottom-14 left-2 bg-green'></div>
                                <div className='relative w-8 h-8 rounded-full bottom-3 bg-green'></div>
                                <p
                                    className={
                                        isDesktopOrLaptop
                                            ? "absolute -left-9 top-20 font-normal text-xl text-MetallicBlue text-center"
                                            : "absolute -left-9 top-28 -rotate-90 font-medium text-xl text-MetallicBlue text-center"
                                    }
                                >
                                    {" "}
                                    45{t("about-pilot-million")} <br />{" "}
                                    {t("about-pilot-reg-2")}
                                </p>
                            </div>

                            <div className='relative bottom-10'>
                                <h2 className='relative text-xl font-extrabold bottom-16 text-MetallicBlue'>
                                    2025
                                </h2>
                                <div className='absolute h-px rotate-90 bg-green w-14 bottom-1 -left-3'></div>
                                <div className='relative w-3 h-3 rounded-full bottom-14 left-2 bg-green'></div>
                                <div className='relative w-8 h-8 rounded-full bottom-3 bg-green'></div>
                                <p
                                    className={
                                        isDesktopOrLaptop
                                            ? "absolute -left-9 top-20 font-normal text-xl text-MetallicBlue text-center"
                                            : "absolute -left-9 top-28 -rotate-90 font-medium text-xl text-MetallicBlue text-center"
                                    }
                                >
                                    {" "}
                                    70{t("about-pilot-million")} <br />{" "}
                                    {t("about-pilot-reg-2")}
                                </p>
                            </div>

                            <div className='relative bottom-10 left-2 '>
                                <h2 className='relative text-xl font-extrabold bottom-16 left-2 text-MetallicBlue'>
                                    2026
                                </h2>

                                <div className='absolute h-px rotate-90 bg-green w-14 bottom-1 -left-1 '></div>
                                <div className='relative w-3 h-3 rounded-full bottom-14 left-4 bg-green'></div>
                                <div className='relative w-8 h-8 rounded-full bottom-3 left-2 bg-green'></div>
                                <p
                                    className={
                                        isDesktopOrLaptop
                                            ? "absolute flex w-56 top-20 -left-20 tracking-tight bottom font-normal text-xl text-MetallicBlue text-center "
                                            : "absolute -left-9 top-20 -rotate-90 font-medium text-xl text-MetallicBlue text-center"
                                    }
                                >
                                    {" "}
                                    {t("about-pilot-transtion")}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className='w-full bg-cover  bg-principle'>
                    <div className='flex flex-col items-center w-full h-full px-10 bg-about-pilot py-7'>
                        <Animate.FadeUp>
                            <div className='flex flex-col mb-5 text-2xl text-white md:text-5xl'>
                                <div className='flex'>
                                    <h1 className='pb-1 font-extrabold'>
                                        Pilot{" "}
                                    </h1>
                                    <h1 className='pl-2.5 mb-4'>
                                        {" "}
                                        {t("about-pilot-reg-2")}
                                    </h1>
                                </div>
                                <hr className='bg-green border-green border-2 w-[15%] self-center' />
                            </div>
                        </Animate.FadeUp>

                        <Animate.FadeUp>
                            <div className='w-full text-sm leading-tight text-center text-white font-extralight '>
                                <p>
                                    The Fayda IDMS is the central Foundational
                                    ID Management system that integrates with
                                    many other external Identification System
                                    (ABIS) alternatives, and card printing
                                    services.
                                </p>
                            </div>
                        </Animate.FadeUp>
                        <button className='bg-darkgreen py-0.5 px-8 rounded-full text-white mt-6'>
                            {" "}
                            Load More{" "}
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default Pilot;
