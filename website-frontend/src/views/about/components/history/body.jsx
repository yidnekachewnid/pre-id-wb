import React from 'react';
import { useMediaQuery } from "react-responsive";
import {  Animate } from "../../../../hooks/animations";
import { useTranslation } from 'react-i18next';

const Registrationss = () => {
  const isDesktopOrLaptop = useMediaQuery({
    query: '(min-width: 1224px)'
  })
  const {t} = useTranslation()

  return (
    <div className="flex flex-col items-center justify-center w-full h-full pb-2 scale-90 md:pb-0 pt-14 md:scale-100 ">
     
      <Animate.FadeUp>
        <div className="flex items-center justify-center w-full text-5xl md:text-6xl ">
          <h1 className="pb-1.5 font-extrabold text-MetallicBlue">{t('about-pilot-reg')}</h1>
          {/* <h1 className="pl-2.5 text-green mb-2 font-semibold"> Registrations</h1> */}
          
        </div>

        <div className='bg-green h-1 w-[100%] flex'></div>
      </Animate.FadeUp>

      <Animate.FadeUp>
        <div className="flex flex-col items-center justify-center pt-5 pb-5 place-items-center">
          <Animate.FadeUp>
            <p className="relative w-full p-3 px-40 text-lg leading-tight text-center  md:text-xl text-MetallicBlue">
            {t('about-pilot-reg-text')}
            </p>
          </Animate.FadeUp>
        </div>
  </Animate.FadeUp>

      {/* <Animate.FadeUp> */}
      
<div className={isDesktopOrLaptop ? " relative flex justify-between w-full bottom-9" : "relative flex flex-col rotate-90 justify-between bottom-20 mb-52"}>

              <div className='relative flex justify-between w-[100%] h-1 bg-MetallicBlue m-60 text-xl'>
              {/* put date, amount of registrations and "registrations" text here and align vertically, 
              then use outer div to space all circles equally(justify-between)*/}
              
              <div className="relative w-8 h-8 -m-3 rounded-full bg-green"></div>
              <p className={isDesktopOrLaptop ? 'absolute top-10 -left-12 font-normal text-MetallicBlue text-center' : "absolute -left-14 top-16 -rotate-90 font-medium text-xl text-MetallicBlue text-center"}>5M <br/> {t('about-pilot-registrations')}</p>
              
              <div className='relative bottom-10'>
                <h2 className='relative font-extrabold bottom-16 text-MetallicBlue'>2022</h2>
                <div className='absolute h-px rotate-90 bg-green w-14 bottom-1 -left-3'></div>
                <div className="relative w-3 h-3 rounded-full bottom-14 left-2 bg-green"></div>
                <div className="relative w-8 h-8 rounded-full bottom-3 bg-green"></div>
                <p className={isDesktopOrLaptop ? 'absolute -left-9 top-20 font-normal text-MetallicBlue text-center' : "absolute -left-10 top-28 -rotate-90 font-medium text-xl text-MetallicBlue text-center"}> 15M <br/> {t('about-pilot-registrations')}</p>
              </div>

              <div className='relative bottom-10'>
                <h2 className='relative font-extrabold bottom-16 text-MetallicBlue'>2023</h2>
                <div className='absolute h-px rotate-90 bg-green w-14 bottom-1 -left-3'></div>
                <div className="relative w-3 h-3 rounded-full bottom-14 left-2 bg-green"></div>
                <div className="relative w-8 h-8 rounded-full bottom-3 bg-green"></div>
                <p className={isDesktopOrLaptop ? 'absolute -left-9 top-20 font-normal text-MetallicBlue text-center' : "absolute -left-9 top-28 -rotate-90 font-medium text-xl text-MetallicBlue text-center"}> 38M <br/> {t('about-pilot-registrations')}</p>
              </div>

              <div className='relative bottom-10'>
                <h2 className='relative font-extrabold bottom-16 text-MetallicBlue'>2024</h2>
                <div className='absolute h-px rotate-90 bg-green w-14 bottom-1 -left-3'></div>
                <div className="relative w-3 h-3 rounded-full bottom-14 left-2 bg-green"></div>
                <div className="relative w-8 h-8 rounded-full bottom-3 bg-green"></div>
                <p className={isDesktopOrLaptop ? 'absolute -left-9 top-20 font-normal text-MetallicBlue text-center' : "absolute -left-9 top-28 -rotate-90 font-medium text-xl text-MetallicBlue text-center"}> 65M <br/> {t('about-pilot-registrations')}</p>
              </div>   

              <div className='relative bottom-10'>
                <h2 className='relative font-extrabold bottom-16 text-MetallicBlue'>2025</h2>
                <div className='absolute h-px rotate-90 bg-green w-14 bottom-1 -left-3'></div>
                <div className="relative w-3 h-3 rounded-full bottom-14 left-2 bg-green"></div>
                <div className="relative w-8 h-8 rounded-full bottom-3 bg-green"></div>
                <p className={isDesktopOrLaptop ? 'absolute -left-9 top-20 font-normal text-MetallicBlue text-center' : "absolute -left-9 top-28 -rotate-90 font-medium text-xl text-MetallicBlue text-center"}> 70M <br/> {t('about-pilot-registrations')}</p>
              </div>

              <div className='relative bottom-10 left-5'>
                <h2 className='relative font-extrabold bottom-16 left-2 text-MetallicBlue'>2026</h2>
                <div className='absolute h-px rotate-90 bg-green w-14 bottom-1 -left-1 '></div>
                <div className="relative w-3 h-3 rounded-full bottom-14 left-4 bg-green"></div>
                <div className="relative w-8 h-8 rounded-full bottom-3 left-2 bg-green"></div>
                <p className={isDesktopOrLaptop ? 'absolute flex w-56 top-20 -left-20 tracking-tight bottom font-normal text-MetallicBlue text-center ' : "absolute -left-9 top-20 -rotate-90 font-medium text-xl text-MetallicBlue text-center"}> {t('about-pilot-transtion')}</p>
              </div>
            </div>      
            </div>
      {/* </Animate.FadeUp> */}

        
    </div>
  )
}

export default Registrationss;