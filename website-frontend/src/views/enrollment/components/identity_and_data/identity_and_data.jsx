import React from "react";
import { useTranslation } from "react-i18next";

const Identity_and_data = ({ list }) => {
    const { t } = useTranslation();
    return (
        <>
            <div className='grid grid-cols-2 gap-2 text-xl '>
                {list.slice(0, 1).map((listItem) => (
                    <div className='mb-16 backdrop-brightness-95 text-justify col-span-2'>
                        <div className='grid grid-cols-2 px-40 py-10'>
                            <img
                                src={listItem.image_url}
                                alt='enrollment'
                                className='w-[80%] mr-14'
                            />
                            <div className='pl-10'>
                                <div className='mb-7'>
                                    <h2 className='relative text-MetallicBlue font-semibold text-4xl'>
                                        {t("enrollment-identity-proof")}
                                    </h2>
                                    <hr className='border-2 w-[16%] border-green' />
                                </div>
                                <p>{t("enrollment-identity-proof-text")}</p>
                            </div>
                        </div>
                    </div>
                ))}

                {list.slice(0, 1).map((listItem) => (
                    <div className='flex flex-row px-40 mb-14 col-span-2'>
                        <div className='grid grid-row-2'>
                            <div className='mb-3'>
                                <h2 className='relative text-MetallicBlue font-semibold text-4xl'>
                                    {" "}
                                    {t("enrollment-identity-data")}
                                </h2>
                                <hr className='border-2 w-[12%] border-green' />
                            </div>
                            <p className='relative pr-20 bottom-14 mt-10 text-justify'>
                                {t("enrollment-identity-data-text")}
                            </p>
                        </div>
                        <img
                            src={listItem.image_url}
                            alt='data'
                            className='w-[40%] mr-14 bg-cover'
                        />
                    </div>
                ))}
            </div>
        </>
    );
};

export default Identity_and_data;
