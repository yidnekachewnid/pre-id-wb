import React, { useEffect, useState } from "react";
import idDayLogo from "../../../../assets/ID4Africa_2025_Event_Logo,_v01_tempo_EN_Horizontal_white_Copy.png";
import pmo from "../../../../assets/pmo.png";
import fayda from "../../../../assets/nidlogo.png";
import faydamobile from "../../../../assets/logo_only.png";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
const TimerCountComponent = ({ openModal }) => {
    const calculateTimeLeft = () => {
        const difference = +new Date("2025-05-20") - +new Date();
        let timeLeftIs = [];
        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((difference / 1000 / 60) % 60);
            const seconds = Math.floor((difference / 1000) % 60);

            timeLeftIs = [days, hours, minutes, seconds];
        } else {
            setTimeIsUp(true);
        }
        return timeLeftIs;
    };
    const [timeLeft, setTimeLeft] = useState([]);
    const [timeIsUp, setTimeIsUp] = useState(false);
    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearTimeout(timer);
    }, [timeLeft]);
    const { t } = useTranslation();

    return (
        <div className='flex w-full flex-col items-end justify-center gap-2 pb-10 font-barlow'>
            <div className='flex min-w-[350px] max-w-[650px] max-h-[250px] md:max-h-[400px] justify-center'>
                <img src={idDayLogo} className='object-scale-down' />
            </div>
            <div class='text-center text-[#083247] mb-10 px-5 w-full'>
                <span class='inline-block bg-[#FFC501] font-bold text-base md:text-xl uppercase px-2 py-1'>
                    The largest global identity movement
                </span>
                <br />
                <span class='inline-block bg-[#FFC501] font-bold text-base md:text-xl uppercase px-2 py-1 mt-1'>
                    Gathers at the land of the origins
                </span>
            </div>

            <a
                href='https://id4africaevents.com/'
                target='_blank'
                className='w-fit mx-auto'
            >
                <div
                    className='bg-id4africa-gradient
             border border-white font-semibold w-full max-w-[300px]
             rounded-full text-lg md:text-2xl px-8 md:px-14 py-1 text-white
             mb-2 hover:scale-105 transition duration-300 ease-in-out text-center block'
                >
                    {t("learn-more")}
                </div>
            </a>

            {timeIsUp ? (
                <></>
            ) : (
                <div className='w-full px-5'>
                    <div className='flex justify-center w-full p-5 md:max-w-fit mx-auto mt-8 rounded-2xl bg-[#FFC501] text-[#083247] shadow-sm font-bold border border-white'>
                        <div className='px-4 md:px-10 w-full md:min-w-[100px] flex flex-col items-center justify-center'>
                            <p className='text-4xl'>{timeLeft[0]}</p>
                            <p> {t("days")}</p>
                        </div>
                        <div className='px-4 md:px-10 w-full md:min-w-[100px] flex flex-col items-center justify-center border-x border-[#083247]'>
                            <p className='text-4xl'>{timeLeft[1]}</p>
                            <p> {t("hours")}</p>
                        </div>
                        <div className='px-4 md:px-10 w-full md:min-w-[100px] flex flex-col items-center justify-center'>
                            <p className='text-4xl'>{timeLeft[2]}</p>
                            <p> {t("minutes")}</p>
                        </div>
                    </div>
                    <div className='rounded-b-2xl bg-white flex items-center justify-center w-fit mx-auto px-8 md:px-16 gap-5 py-2'>
                        <p className='text-[#083247] font-semibold text-xk'>
                            Hosted By
                        </p>
                        <img
                            src={pmo}
                            alt='pmo'
                            className='h-[40px] aspect-square '
                        />
                        <img
                            src={fayda}
                            alt='national id'
                            className='h-[40px] aspect-3/4 hidden md:block'
                        />{" "}
                        <img
                            src={faydamobile}
                            alt='national id'
                            className='h-[40px] aspect-square md:hidden'
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default TimerCountComponent;
