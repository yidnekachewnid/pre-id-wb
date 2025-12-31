import React from "react";
import issuance from "../../../../assets/photo_2022-05-18_17-58-24.jpg";
import automated from "../../../../assets/Automated-Validation-01-1.jpg";
import { useTranslation } from "react-i18next";

const Content3 = () => {
    const { t } = useTranslation();
    return (
        <>
            <div className='grid grid-cols-2 gap-2 text-xl '>
                <div className='mb-16 backdrop-brightness-95 text-justify col-span-2'>
                    <div className='grid grid-cols-2 px-40 py-10'>
                        <img
                            src={automated}
                            alt='automated'
                            className='w-[80%] mr-14'
                        />
                        <div className='pl-10'>
                            <div className='mb-3'>
                                <h2 className='relative text-MetallicBlue font-semibold text-4xl'>
                                    {t("strategies-stake-holder-engagement")}
                                </h2>
                                <hr className='border-2 w-[18%] border-green' />
                            </div>
                            <p>{t("strategies-validation-consent")}</p>
                        </div>
                    </div>
                </div>

                <div className='flex flex-row px-40 mb-14 col-span-2 '>
                    <div className='grid grid-row-2'>
                        <div className='mb-4'>
                            <h2 className='relative text-MetallicBlue font-semibold text-4xl'>
                                {" "}
                                {t("strategies-validation-unique")}
                            </h2>
                            <hr className='border-2 w-[15%]  mb-10 border-green' />
                        </div>
                        <p className='relative pr-20 bottom-14 mt-5 text-justify'>
                            {t("strategies-validation-unique-text")}
                        </p>
                    </div>
                    <img
                        src={issuance}
                        alt='issuance'
                        className='w-[40%] mr-14 bg-cover'
                    />
                </div>
            </div>
        </>
    );
};

export default Content3;
