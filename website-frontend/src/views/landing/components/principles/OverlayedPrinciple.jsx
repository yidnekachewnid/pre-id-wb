import React from "react";
import { useNavigate } from "react-router";
import { useMediaQuery } from "react-responsive";
import valuesIcon from "../../../../assets/valuesIcon.png";
import visionIcon from "../../../../assets/visionIcon.png";
import missionIcon from "../../../../assets/missionIcon.png";

import { Animate } from "../../../../hooks/animations";
import { useTranslation } from "react-i18next";
import { Trans } from "react-i18next";

const Principle = () => {
    const isDesktopOrLaptop = useMediaQuery({
        query: "(min-width: 1224px)",
    });
    const { t } = useTranslation();
    const navigate = useNavigate();
    return (
        <>
            {isDesktopOrLaptop ? (
                <div className=''>
                    <div className='flex flex-col items-center w-full h-full pt-0 scale-90 md:scale-100 '>
                        <div className='grid justify-center w-full grid-cols-3 gap-20 px-24 pt-5 pb-7 md:gap-28 place-items-center justify-items '>
                            <Animate.ScaleIn>
                                <div class='  flex flex-col place-items-center max-w-sm p-5 py-3 bg-white rounded-xl  shadow-[5px_12px_50px_-14px_rgb(0,0,0,0.3)] text-center px-8'>
                                    <Animate.ScaleIn>
                                        <img
                                            src={visionIcon}
                                            alt='vision Icon'
                                            className='w-32 '
                                        ></img>
                                    </Animate.ScaleIn>
                                    <Animate.ScaleIn>
                                        <h5 class='mb-2 text-4xl font-bold my-4'>
                                            {t("Vision")}
                                        </h5>
                                    </Animate.ScaleIn>

                                    <Animate.ScaleIn>
                                        <p class='font-normal text-lg dark:text-gray-400'>
                                            {t("vision-text")}
                                        </p>
                                    </Animate.ScaleIn>
                                </div>
                            </Animate.ScaleIn>

                            <Animate.ScaleIn>
                                <div class=' flex flex-col place-items-center max-w-sm p-5 py-3 bg-white rounded-xl  shadow-[5px_12px_50px_-14px_rgb(0,0,0,0.3)] text-center px-8'>
                                    <Animate.ScaleIn>
                                        {/* <div className="w-24 h-24 bg-darkred"> */}
                                        <img
                                            src={missionIcon}
                                            alt='Mission Icon'
                                            className='w-32 '
                                        ></img>
                                        {/* </div> */}
                                    </Animate.ScaleIn>

                                    <Animate.ScaleIn>
                                        <h5 class='mb-2 text-4xl font-bold my-4'>
                                            {t("Mission")}
                                        </h5>
                                    </Animate.ScaleIn>

                                    <Animate.ScaleIn>
                                        <p class='font-normal text-lg dark:text-gray-400'>
                                            {t("mission-text")}
                                        </p>
                                    </Animate.ScaleIn>
                                </div>
                            </Animate.ScaleIn>

                            <Animate.ScaleIn>
                                <div class=' flex flex-col place-items-center py-3 max-w-sm p-5 bg-white rounded-xl  shadow-[5px_12px_50px_-14px_rgb(0,0,0,0.3)] text-center px-8'>
                                    <Animate.ScaleIn>
                                        <div className='flex items-center justify-center w-20 h-20 bg-cover'>
                                            <img
                                                src={valuesIcon}
                                                alt='Values Icon'
                                                className='w-32 bg-cover '
                                            ></img>
                                        </div>
                                    </Animate.ScaleIn>

                                    <Animate.ScaleIn>
                                        <h5 class='mb-2 text-4xl font-bold my-5'>
                                            {t("Values")}
                                        </h5>
                                    </Animate.ScaleIn>

                                    <Animate.ScaleIn>
                                        <p class='font-normal text-lg dark:text-gray-400'>
                                            <Trans i18nKey='values-text' />
                                        </p>
                                    </Animate.ScaleIn>
                                </div>
                            </Animate.ScaleIn>
                        </div>

                        {/* // :
      // <CardSliderStakeholder/>} */}
                    </div>
                    {/* <AboutWithoutTitle /> */}

                    <div className='bg-right-bottom bg-cover bg-principle '>
                        <div className='w-full h-full px-24 text-white -mt-36 py-14 md:px-12 bg-MetallicBlue/80 '>
                            <div className='flex '>
                                <div className=' w-[40%] md:w-[45%]  h-[60%] mt-10 mr-16 md:mr-3 '>
                                    <div className='flex text-4xl mt-14 md:text-4xl lg:text-5xl xl:text-6xl '>
                                        <h1 className='pr-2 font-semibold  text-green'>
                                            {t("nid")}
                                        </h1>
                                        <h1 className='pb-10  '>
                                            {t("principles")}
                                        </h1>
                                    </div>

                                    <p className='text-xl text-justify text-white '>
                                        {t("principles-text")}
                                    </p>
                                    {/* <p className="pt-4 text-base text-justify text-white/70 ">
                  National Id shall mean foundational Digital ID. From this
                  Program's perspective , the term.
                </p> */}
                                    {/* <button className=" px-12  mt-2 self-center font-semibold scale-90 h-8 btnnid rounded-2xl md:scale-100 hover:bg-[#083247]">
                          Learn More
                        </button> */}
                                </div>

                                <div className=' py-5 grid grid-cols-3 gap-3 mt-24 mb-20 ml-10 place-items-center  w-[60%] md:2-[70] text-base xl:text-base md:text-xs lg:text-sm font-bold  text-center'>
                                    <div className='relative flex justify-center w-full '>
                                        <div className='w-[80%] h-[85%] px-5 py-4 flex flex-col justify-center items-center border-2 border-white/20 rounded-2xl hover:text-MetallicBlue transition-all duration-300 ease-out cursor-pointer group'>
                                            <div className=' absolute bottom-0 w-0 h-0 group-hover:w-[80%] transition-all ease-out duration-300 group-hover:h-full bg-green flex flex-col justify-center items-center rounded-2xl'>
                                                {" "}
                                            </div>
                                            <h2 className='relative text-lg'>
                                                {t("principles-privacy")}
                                            </h2>
                                            {/* <div className="border-b-4 border-green"> </div> */}
                                        </div>
                                        <div className='absolute bottom-0 w-20 border-b-4 border-green'>
                                            {" "}
                                        </div>
                                    </div>

                                    <div className='relative flex justify-center w-full '>
                                        <div className='w-[80%] h-[85%] px-16 py-4 flex flex-col justify-center items-center border-2 border-white/20 rounded-2xl hover:text-MetallicBlue transition-all duration-300 ease-out cursor-pointer group'>
                                            <div className='absolute bottom-0 w-0 h-0 group-hover:w-[80%] transition-all ease-out duration-300 group-hover:h-full bg-green flex flex-col justify-center items-center rounded-2xl'>
                                                {" "}
                                            </div>
                                            <h2 className='relative text-lg'>
                                                {t("principles-inclusion")}
                                            </h2>
                                            {/* <div className="border-b-4 border-green"> </div> */}
                                        </div>
                                        <div className='absolute bottom-0 w-20 border-b-4 border-green'>
                                            {" "}
                                        </div>
                                    </div>

                                    <div className='relative flex justify-center w-full'>
                                        <div className='w-[80%] h-[85%] px-2 py-4 flex flex-col justify-center items-center border-2 border-white/20 rounded-2xl hover:text-MetallicBlue transition-all duration-300 ease-out cursor-pointer group'>
                                            <div className='absolute bottom-0 w-0 h-0 group-hover:w-[80%] transition-all ease-out duration-300 group-hover:h-full bg-green flex flex-col justify-center items-center rounded-2xl'>
                                                {" "}
                                            </div>
                                            <h2 className='relative text-lg'>
                                                {t("principles-auth")}
                                            </h2>
                                            {/* <div className="border-b-4 border-green"> </div> */}
                                        </div>
                                        <div className='absolute bottom-0 w-20 border-b-4 border-green'>
                                            {" "}
                                        </div>
                                    </div>

                                    <div className='relative flex justify-center w-full '>
                                        <div className='w-[80%] h-[85%]  px-16 py-4 flex flex-col justify-center items-center border-2 border-white/20 rounded-2xl hover:text-MetallicBlue transition-all duration-300 ease-out cursor-pointer group'>
                                            <div className='absolute bottom-0 w-0 h-0 group-hover:w-[80%] transition-all ease-out duration-300 group-hover:h-full bg-green flex flex-col justify-center items-center rounded-2xl'>
                                                {" "}
                                            </div>
                                            <h2 className='relative text-lg'>
                                                {t("principles-usage")}
                                            </h2>
                                        </div>
                                        <div className='absolute bottom-0 w-20 border-b-4 border-green'>
                                            {" "}
                                        </div>
                                    </div>

                                    <div className='relative flex justify-center w-full h-full'>
                                        <div className='w-[80%] h-full px-2 py-4 flex flex-col justify-center items-center border-2 border-white/20 rounded-2xl hover:text-MetallicBlue transition-all duration-300 ease-out cursor-pointer group'>
                                            <div className='absolute bottom-0 w-0 h-0 group-hover:w-[80%] transition-all ease-out duration-300 group-hover:h-full bg-green flex flex-col justify-center items-center rounded-2xl'>
                                                {" "}
                                            </div>
                                            <h2 className='relative text-lg'>
                                                {t("principle-design")}
                                            </h2>
                                            {/* <div className="border-b-4 border-green"> </div> */}
                                        </div>
                                        <div className='absolute bottom-0 w-20 border-b-4 border-green'>
                                            {" "}
                                        </div>
                                    </div>

                                    {/* <div className="relative flex justify-center w-full h-full">
                  <div className="w-[80%] h-full px-16 py-4 flex flex-col justify-center items-center border-2 border-white/20 rounded-2xl hover:text-MetallicBlue transition-all duration-300 ease-out cursor-pointer group">
                    <div className="absolute bottom-0 w-0 h-0 group-hover:w-[80%] transition-all ease-out duration-300 group-hover:h-full bg-green flex flex-col justify-center items-center rounded-2xl">
                      {" "}
                    </div>
                    <h2 className="relative text-lg text-extrabold ">{t("principles-gov")}</h2>
                    
                  </div>
                  <div className="absolute bottom-0 w-20 border-b-4 border-green">
                    {" "}
                  </div>
                </div> */}

                                    <div
                                        onClick={() => navigate("/principles")}
                                        className='relative w-[80%] h-[85%]  px-5 py-4  flex flex-col justify-center  items-center border-2 border-white/20 rounded-2xl cursor-pointer overflow-hidden transition-all duration-150 ease-in-out hover:pl-10 hover:pr-6 bg-gray-50 group'
                                    >
                                        <div class='absolute right-0 pr-4 duration-200 ease-out group-hover:translate-x-12'>
                                            <svg
                                                class='w-5 h-5 text-green-400'
                                                stroke='currentColor'
                                                viewBox='0 0 24 24'
                                            >
                                                <path
                                                    stroke-linecap='round'
                                                    stroke-linejoin='round'
                                                    stroke-width='2'
                                                    d='M14 5l7 7m0 0l-7 7m7-7H3'
                                                ></path>
                                            </svg>
                                        </div>
                                        <div class='absolute left-0 pl-2.5 -translate-x-12 group-hover:translate-x-0 ease-out duration-200'>
                                            <svg
                                                class='w-5 h-5 text-green-400'
                                                stroke='currentColor'
                                                viewBox='0 0 24 24'
                                            >
                                                <path
                                                    stroke-linecap='round'
                                                    stroke-linejoin='round'
                                                    stroke-width='2'
                                                    d='M14 5l7 7m0 0l-7 7m7-7H3'
                                                ></path>
                                            </svg>
                                        </div>
                                        <h2 className=''>{t("learn-more")}</h2>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div></div>
            )}
        </>
    );
};
export default Principle;
