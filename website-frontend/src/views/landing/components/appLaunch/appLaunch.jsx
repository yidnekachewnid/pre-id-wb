import { useState } from "react";
import appstore from "../../../../assets/app launch/google and apple-01.png";
import playstore from "../../../../assets/app launch/google and apple-02.png";
import Iframe from "react-iframe";
import mainImage from "../../../../assets/app launch/app.png";
import thumbnail from "../../../../assets/app launch/thumbnail.png";
import playbutton from "../../../../assets/app launch/play button-01.png";

import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
const AppLaunch = () => {
    const [VidOpen, setVidOpen] = useState(false);
    const [vidModal, setVidModal] = useState("");
    const { t } = useTranslation();
    function toggleVidModal(vidUrl) {
        setVidOpen(!VidOpen);
        setVidModal(vidUrl);
    }
    return (
        <div class='flex w-full px-5 h-full bg-center bg-cover justify-center bg-app-launch text-white'>
            {VidOpen && (
                <div
                    className='fixed top-0 left-0 w-full h-full py-20 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-all duration-500'
                    onClick={toggleVidModal}
                >
                    <div className='relative w-full h-full px-2 flex hover:cursor-pointer hover:scale-105 transition-all duration-500 items-center justify-center'>
                        <Iframe
                            url={vidModal}
                            id=''
                            className='flex w-[80%] h-full'
                            display='block'
                            position='relative'
                            frameborder='0'
                            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
                            allowfullscreen
                        />
                    </div>
                </div>
            )}
            <div className='grid md:grid-cols-2 max-w-[1600px]'>
                <div className='w-full relative'>
                    <div className='flex absolute bottom-0 inset-x-0 mx-auto'>
                        <motion.img
                            initial={{ y: 0 }}
                            animate={{ y: [0, 80, 80, 0] }}
                            transition={{
                                duration: 3,
                                times: [0, 0.5, 0.5, 1],
                                ease: "easeInOut",
                                repeat: Infinity,
                                repeatType: "reverse",
                            }}
                            src={mainImage}
                            className='w-full max-w-[500px] mx-auto'
                        />
                    </div>
                    <img
                        src={mainImage}
                        className='w-full max-w-[500px] mx-auto invisible'
                    />
                </div>
                <div className='w-full flex flex-col gap-10 pt-32 pb-32'>
                    <p className='text-6xl text-[#FFB400] font-bold'>
                        {t("services-mobile-app")}
                    </p>
                    <p className='text-2xl'>{t("service-mobile-app-text")}</p>
                    <div className='md:flex gap-5 space-y-5'>
                        <div
                            className='w-full relative rounded-[8px] flex md:max-w-[300px] aspect-video overflow-clip border-2 border-white'
                            onClick={() =>
                                toggleVidModal("https://youtu.be/BffUQ0oqfuE")
                            }
                        >
                            <img
                                src={thumbnail}
                                className='z-20 object-cover w-full'
                            />
                            <div className='absolute z-30 flex justify-center items-center w-full h-full bg-black/20'>
                                <img
                                    src={playbutton}
                                    className='flex max-w-[30px]'
                                />
                            </div>
                        </div>
                        <div className='flex flex-col w-full gap-5 max-w-[500px] justify-center'>
                            <div className='text-center px-5 py-1.5 text-2xl border border-white rounded-[8px]'>
                                <p>Download Now!</p>
                                <div className='grid grid-cols-2 gap-5 max-w-[500px]'>
                                    <a
                                        href='https://apps.apple.com/us/app/fayda-id/id6740314990'
                                        className='w-full'
                                        target='_blank'
                                    >
                                        <img
                                            src={appstore}
                                            className='w-full'
                                        />
                                    </a>
                                    <a
                                        href='https://play.google.com/store/apps/details?id=et.fayda.nidfaydaApp&pcampaignid=web_share'
                                        className='w-full'
                                        target='_blank'
                                    >
                                        <img src={playstore} className='' />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AppLaunch;
