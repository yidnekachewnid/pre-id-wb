import React from "react";
import { useMediaQuery } from "react-responsive";
import { useTranslation } from "react-i18next";
import TopBar from "../../../components/navbar/navbar";
import Sidebar from "../../../components/sidebar/sidebar";
import parse from "react-html-parser";
const Hero = () => {
    const isDesktopOrLaptop = useMediaQuery({
        query: "(min-width: 1224px)",
    });
    const { t } = useTranslation();
    return (
        <div className='bg-card-print bg-cover bg-right md:bg-center '>
            <div className=''>
                {isDesktopOrLaptop ? <TopBar /> : <Sidebar />}

                <div className='px-10 md:px-10 xl:px-0 md:pt-20 xl:pt-52 xl:pl-28 xl:pr-40 space-y-5 bg-black/40 md:bg-transparent'>
                    <p className='pt-24'></p>
                    <div className='flex justify-start pt-52 md:pt-32 md:p-0  text-4xl md:text-7xl'>
                        <h1 className='pr-2 mb-0 font-bold text-white '>
                            {t("card-print-title-Nid")}{" "}
                            <span className='font-normal'>
                                {t("card-print-title-span")}
                            </span>
                        </h1>
                    </div>

                    <div className='pb-8 mt-4 text-white text-xl md:text-xl space-y-2'>
                        <p>{t("card-print-description")}</p>
                        <div className='text-xl'>
                            <p className='font-semibold text-[#47F4C7]'>
                                {t("card-print-note")}
                            </p>
                            <div className='py-3'>
                                <p className='indent-3'>
                                    {t("card-print-bulletain1")}
                                </p>
                                <p className='indent-3 '>
                                    {t("card-print-bulletain2")}
                                </p>
                                <p className='indent-3 '>
                                    {t("card-print-bulletain3")}
                                </p>
                            </div>
                            <p className='[&>a]:text-[#47F4C7]'>
                                {parse(t("card-print-closing"))}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
