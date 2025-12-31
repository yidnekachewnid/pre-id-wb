import React from "react";
import { useTranslation } from "react-i18next";

function Hero() {
    const { t } = useTranslation();
    return (
        <>
            <div class='bg-faq bg-center bg-cover flex bg-Enrollment-b'>
                <div className='bg-hero-gradient_n flex h-full w-full '>
                    <div className='flex justify-start text-4xl md:text-5xl w-full md:pt-24 pt-32 md:pl-40 pl-10'>
                        <h1 className='pr-2 pb-10 font-bold  text-white w-full'>
                            {t("enrollment-hero-text")}
                        </h1>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Hero;
