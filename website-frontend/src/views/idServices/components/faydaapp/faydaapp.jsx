import React from "react";
import { useMediaQuery } from "react-responsive";
import { useTranslation } from "react-i18next";
import MobileImg from "../../../../assets/fayda-app.png";
import AppleLogo from "../../../../assets/applelogo.svg";
import Googleplaylogo from "../../../../assets/googleplaylogo.svg";

const Faydaapp = () => {
    const { t } = useTranslation();
    const isDesktopOrLaptop = useMediaQuery({
        query: "(min-width: 1224px)",
    });

    return (
        <div id='mobile-app-section'>
            {isDesktopOrLaptop ? (
                <div class=' text-white  bg-update-services bg-left-top bg-cover h-fit w-full'>
                    <div className='flex flex-col pb-0 bg-black/40'>
                        <div
                            id='mobile-app'
                            className='z-0 flex flex-col bg-white'
                        >
                            <div className='flex items-end gap-20 px-28 text-[#083247]'>
                                <div
                                    id='mobile-app'
                                    className='flex flex-col mb-40  w-[55%]'
                                >
                                    <h1 className='text-6xl font-semibold text-MetallicBlue'>
                                        {t("services-mobile-app")}
                                    </h1>
                                    <p className='text-2xl font-normal w-[80%] text-justify mt-5 '>
                                        {t("service-mobile-app-text")}{" "}
                                    </p>

                                    <div className='flex items-center grid-cols-3 gap-5 mt-8 '>
                                        <div className='w-full flex gap-10'>
                                            <div className='flex-col bg-MetallicBlue/90 opacity-95 ease-in-out duration-200 hover:opacity-100 hover:scale-105 items-center justify-center leading-tight rounded-lg cursor-pointer shadow-sm border-2 border-MetallicBlue'>
                                                <a
                                                    href='https://apps.apple.com/us/app/fayda-id/id6740314990'
                                                    className='w-full'
                                                    target='_blank'
                                                >
                                                    <div className='flex w-full items-center px-5 py-1 gap-5'>
                                                        <img
                                                            className='w-full object-contain max-h-[40px]'
                                                            src={AppleLogo}
                                                        />

                                                        <div className='flex-col items-center justify-center leading-tight rounded-lg cursor-pointer w-full min-w-fit'>
                                                            <p className='lg:text-lg md:text-lg font-extralight text-white min-w-fit'>
                                                                Download on the
                                                            </p>
                                                            <p className='font-bold lg:text-2xl md:text-xl sm:text-lg text-white min-w-fit'>
                                                                App Store
                                                            </p>
                                                        </div>
                                                    </div>
                                                </a>
                                            </div>
                                            <div className='flex-col bg-MetallicBlue/90 opacity-95 ease-in-out duration-200 hover:opacity-100 hover:scale-105 items-center justify-center leading-tight rounded-lg cursor-pointer shadow-sm border-2 border-MetallicBlue'>
                                                <a
                                                    href='https://play.google.com/store/apps/details?id=et.fayda.nidfaydaApp&pcampaignid=web_share'
                                                    className='w-full'
                                                    target='_blank'
                                                >
                                                    <div className='flex w-full items-center px-5 py-1 gap-5'>
                                                        <img
                                                            className='w-full object-contain max-h-[40px]'
                                                            src={Googleplaylogo}
                                                        />

                                                        <div className='flex flex-col items-center justify-center leading-tight rounded-lg cursor-pointer min-w-fit'>
                                                            <h1 className='lg:text-lg md:text-lg font-extralight text-white min-w-fit'>
                                                                Download on the
                                                            </h1>
                                                            <h1 className='font-bold lg:text-2xl md:text-xl sm:text-lg text-white min-w-fit'>
                                                                Play Store{" "}
                                                            </h1>
                                                        </div>
                                                    </div>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className='relative w-[50%] lg:-left-10 pb-[37px]'>
                                    <img
                                        src={MobileImg}
                                        alt='Logo'
                                        className='items-start align-top scale-y-110'
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div
                    id='mobile-app'
                    className='z-0 flex flex-col w-full px-10 bg-dark py-5'
                >
                    <div className='flex pb-5 '>
                        <div
                            id='mobile-app'
                            className='flex flex-col w-full gap-5'
                        >
                            <div className='flex flex-col items-center gap-5'>
                                <h1 className='text-4xl font-semibold text-MetallicBlue'>
                                    {t("services-mobile-app")}
                                </h1>
                                <p className='text-lg font-normal text-justify  '>
                                    {t("service-mobile-app-text")}{" "}
                                </p>
                            </div>

                            <div className='flex items-center justify-center gap-2 pt-4 pb-4 '>
                                <div className='w-fit  flex-wrap shadow-sm gap-2 shadow-white/80 h-full justify-center flex py-1 align-middle bg-transparent border-2 border-white rounded-lg  place-items-center'>
                                    <div className='flex-col bg-MetallicBlue/90 opacity-95 ease-in-out duration-200 hover:opacity-100 hover:scale-105 items-center justify-center leading-tight rounded-lg cursor-pointer shadow-sm border-2 border-MetallicBlue'>
                                        <a
                                            href='https://apps.apple.com/us/app/fayda-id/id6740314990'
                                            className='w-full'
                                            target='_blank'
                                        >
                                            <div className='flex w-full items-center px-5 py-1 gap-5'>
                                                <img
                                                    className='w-full object-contain max-h-[30px]'
                                                    src={AppleLogo}
                                                />

                                                <div className='flex-col items-center justify-center leading-tight rounded-lg cursor-pointer w-full min-w-fit'>
                                                    <p className='text-base lg:text-lg md:text-lg font-extralight text-white min-w-fit'>
                                                        Download on the
                                                    </p>
                                                    <p className='text-base font-bold lg:text-2xl md:text-xl sm:text-lg text-white min-w-fit text-center'>
                                                        App Store
                                                    </p>
                                                </div>
                                            </div>
                                        </a>
                                    </div>
                                    <div className='flex-col bg-MetallicBlue/90 opacity-95 ease-in-out duration-200 hover:opacity-100 hover:scale-105 items-center justify-center leading-tight rounded-lg cursor-pointer shadow-sm border-2 border-MetallicBlue'>
                                        <a
                                            href='https://play.google.com/store/apps/details?id=et.fayda.nidfaydaApp&pcampaignid=web_share'
                                            className='w-full'
                                            target='_blank'
                                        >
                                            <div className='flex w-full items-center px-5 py-1 gap-5'>
                                                <img
                                                    className='w-full object-contain max-h-[30px]'
                                                    src={Googleplaylogo}
                                                />

                                                <div className='flex flex-col items-center justify-center leading-tight rounded-lg cursor-pointer min-w-fit'>
                                                    <h1 className='text-base lg:text-lg md:text-lg font-extralight text-white min-w-fit'>
                                                        Download on the
                                                    </h1>
                                                    <h1 className='text-base font-bold lg:text-2xl md:text-xl sm:text-lg text-white min-w-fit'>
                                                        Play Store{" "}
                                                    </h1>
                                                </div>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Faydaapp;
