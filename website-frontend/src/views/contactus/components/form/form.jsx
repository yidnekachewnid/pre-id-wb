import React from "react";
import { useTranslation } from "react-i18next";
import { Animate } from "../../../../hooks/animations";
const Form = () => {
    const { t } = useTranslation();

    return (
        <div className='-mt-16 pb-10 p-6 md:p-28'>
            <Animate.FadeUp>
                <div className='md:text-start'>
                    <h2 className='  text-4xl md:text-6xl'>
                        <span className='font-extrabold text-MetallicBlue  my-8'>
                            Connect{" "}
                        </span>{" "}
                        <span className='text-MetallicBlue text-4xl md:text-6xl  font-normal'>
                            with us
                        </span>
                    </h2>
                    <p className='text-MetallicBlue flex  md:px-0 md:justify-start  font-medium p-2 md:p-4 text-lg md:text-2xl'>
                        {t("faq-contact-us-text")}
                    </p>
                </div>
            </Animate.FadeUp>
            <div className='mt-6'>
                <form className='p-2'>
                    <div className='flex flex-col md:flex-row gap-2'>
                        <div className='w-full md:w-2/4'>
                            <label className='text-base font-normal text-MetallicBlue/80'>
                                {" "}
                                {t("name")}{" "}
                            </label>
                            <input
                                className='block p-2 md:p-3 w-full md:placeholder:text-left text-base text-black bg-lavender/30 focus:ring-blue-500'
                                required
                            />
                        </div>
                        <div className='w-full md:w-2/4'>
                            <label className='text-base font-normal text-MetallicBlue/80'>
                                {t("company")}
                            </label>
                            <input
                                className='block p-2 md:p-3 w-full md:placeholder:text-left text-base text-black bg-lavender/30 focus:ring-blue-500'
                                required
                            />
                        </div>
                    </div>

                    <div className='flex flex-col md:flex-row gap-2 my-4'>
                        <div className='w-full md:w-2/4'>
                            <label className='text-base font-normal text-MetallicBlue/80'>
                                {" "}
                                {t("email")}
                            </label>
                            <input
                                className='block p-2 md:p-3 w-full md:placeholder:text-left text-base text-black bg-lavender/30 focus:ring-blue-500'
                                required
                            />
                        </div>
                        <div className='w-full md:w-2/4'>
                            <label className='text-base font-normal text-MetallicBlue/80 '>
                                {t("phone")}
                            </label>
                            <input
                                className='block p-2 md:p-3 w-full md:placeholder:text-left text-base text-black bg-lavender/30 focus:ring-blue-500'
                                required
                            />
                        </div>
                    </div>
                    <div className='mt-4'>
                        <label className='text-base font-normal text-MetallicBlue/80'>
                            {t("comments")}
                        </label>
                    </div>
                    <div>
                        {" "}
                        <textarea
                            rows='4'
                            className='mt-2 p-2 md:p-4 w-full resize-none overflow-hidden text-base md:text-sm text-gray-900 border-0 focus:ring-0 focus:outline-none bg-lavender/30'
                            maxLength={40}
                        ></textarea>
                    </div>
                    <button className='h-12 text-base m-1 text-white w-[40%]  lg:w-[16%] bg-darkgreen rounded-md my-8 hover:bg-[#083247] '>
                        {t("footer-send-message")}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Form;
