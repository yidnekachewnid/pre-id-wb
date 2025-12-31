import React from "react";
import { useTranslation } from "react-i18next";
import enroll from "../../../../assets/FJIfMm1XEAQ4ci6.jpg";
import data from "../../../../assets/photo_2022-05-10_10-49-39.jpg";

const Content1 = () => {
    const { t } = useTranslation();
    return (
        <>
            <div className='grid grid-cols-2 gap-2 text-xl  bg-green'>
                <div className='col-span-2 mb-16 text-justify backdrop-brightness-95'>
                    <div className='grid grid-cols-2 px-40 py-10'>
                        <img
                            src={enroll}
                            alt='strategies'
                            className='w-[80%] mr-14'
                        />
                        <div className='pl-10'>
                            <div className='mb-4'>
                                <h2 className='relative text-4xl font-semibold text-MetallicBlue'>
                                    {t("strategies-identity-proof")}
                                </h2>
                                <hr className='border-2 w-[16%] border-green' />
                            </div>
                            <p>{t("strategies-identity-proof-text")}</p>
                        </div>
                    </div>
                </div>

                <div className='flex flex-row col-span-2 px-40 mb-14'>
                    <div className='grid grid-row-2'>
                        <div className='mb-7'>
                            <h2 className='relative text-4xl font-semibold text-MetallicBlue'>
                                {" "}
                                {t("strategies-identity-data")}
                            </h2>
                            <hr className='border-2 w-[12%] border-green mt-1' />
                        </div>
                        <p className='relative pr-20 mt-10 text-justify bottom-14'>
                            {t("strategies-identity-data-text")}
                        </p>
                    </div>
                    <img
                        src={data}
                        alt='data'
                        className='w-[40%] mr-14 bg-cover'
                    />
                </div>
            </div>
        </>
    );
};

export default Content1;
