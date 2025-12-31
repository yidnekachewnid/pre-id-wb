import React, { useState } from "react";
//import './news.css';
import Iframe from "react-iframe";

import { FaChevronRight } from "react-icons/fa";

import { useTranslation } from "react-i18next";

const Othergallery = ({ list }) => {
    const [activeButtonIndex, setActiveButtonIndex] = useState(0);
    const { t } = useTranslation();

    const [Event, setEvent] = useState("All");

    return (
        <div className=''>
            <div className='flex px-40 mt-20'>
                <div className='w-[18%]'>
                    {" "}
                    <h2 className='text-2xl font-semibold  '>Categories</h2>
                </div>

                <div className=' text-lg font-medium  w-[80%]'>
                    <button className=' bg-button-gradient text-white shadow-2xl rounded-sm px-16   '>
                        <h1>Gallery</h1>
                    </button>
                    <button
                        className={`${
                            activeButtonIndex === 0 ? "underline" : ""
                        } content-center px-6 hover:cursor-pointer hover:underline`}
                        onClick={() => {
                            setActiveButtonIndex(0);
                        }}
                    >
                        {t("Latest")}
                    </button>
                    <hr className='w-[100%] border-MetallicBlue border ' />
                </div>
            </div>

            <div class=' flex backdrop-brightness-95 pl-32 pr-5 py-10 my-10'>
                <div className='flex w-[18%]'>
                    <div className='flex flex-col gap-14 font-semibold text-MetallicBlue  w-44'>
                        <div
                            onClick={() => {
                                setActiveButtonIndex(0);
                                setEvent("All");
                            }}
                            className={`${
                                activeButtonIndex === 0 ? "bg-green" : ""
                            } 
                flex content-center px-3 py-2 justify-center text-xl hover:bg-green rounded-md hover:cursor-pointer group`}
                        >
                            <h3>All</h3>
                            <div className=' ml-auto mt-2'>
                                <FaChevronRight
                                    className={`${
                                        activeButtonIndex === 0
                                            ? "text-white"
                                            : "text-transparent"
                                    } w-4 h-4 group-hover:text-white`}
                                />
                            </div>
                        </div>

                        <div
                            onClick={() => {
                                setActiveButtonIndex(1);
                                setEvent("Pictures");
                            }}
                            className={`${
                                activeButtonIndex === 1 ? "bg-green" : ""
                            } 
                flex content-center px-3 py-2 justify-center text-xl hover:bg-green rounded-md hover:cursor-pointer group`}
                        >
                            <h3>Pictures</h3>
                            <div className=' ml-auto mt-2'>
                                <FaChevronRight
                                    className={`${
                                        activeButtonIndex === 1
                                            ? "text-white"
                                            : "text-transparent"
                                    } w-4 h-4 group-hover:text-white`}
                                />
                            </div>
                        </div>

                        <div
                            onClick={() => {
                                setActiveButtonIndex(2);
                                setEvent("Videos");
                            }}
                            className={`${
                                activeButtonIndex === 2 ? "bg-green" : ""
                            } 
                flex content-center px-3 py-2 justify-center text-xl hover:bg-green rounded-md hover:cursor-pointer group`}
                        >
                            <h3>Videos</h3>
                            <div className=' ml-auto mt-2'>
                                <FaChevronRight
                                    className={`${
                                        activeButtonIndex === 2
                                            ? "text-white"
                                            : "text-transparent"
                                    } w-4 h-4 group-hover:text-white`}
                                />
                            </div>
                        </div>
                    </div>

                    <div className='border ml-7'></div>
                    {/* <hr className=' w-96 rotate-90' /> */}
                </div>

                <div className='grid grid-cols-4 gap-4  font-medium text-green text-xl w-[72%]'>
                    {list.slice(0, 1).map((listItem) =>
                        Event === "Pictures" ? (
                            <div className='relative h-full col-span-2 row-span-2 text-left place-content-center hover:cursor-pointer hover:scale-105 transition-all duration-500'>
                                <img
                                    src={
                                        process.env.REACT_APP_BASE_URL +
                                        listItem.image_url
                                    }
                                    className='w-[100%] h-[100%] object-cover'
                                    alt='gallery img'
                                />

                                <div className='absolute bottom-0 left-0 right-0 px-4 py-20 bg-news-gradient'>
                                    <p className='absolute bottom-0 p-7 text-white'>
                                        {listItem.caption} I1
                                    </p>
                                </div>
                            </div>
                        ) : Event === "All" ? (
                            <div className='relative h-full col-span-2 row-span-2 text-left place-content-center hover:cursor-pointer hover:scale-105 transition-all duration-500'>
                                <Iframe
                                    url={listItem.video_url}
                                    id=''
                                    className='w-full h-full'
                                    display='block'
                                    position='relative'
                                />
                                {/* <div className="absolute bottom-0 left-0 right-0 px-4 py-20 bg-news-gradient">
                  <p className="absolute bottom-0 p-7 text-white">
                    {listItem.caption} I1
                  </p>
                </div> */}
                            </div>
                        ) : Event === "Videos" ? (
                            <div className='relative h-full col-span-2 row-span-2 text-left place-content-center hover:cursor-pointer hover:scale-105 transition-all duration-500'>
                                <Iframe
                                    url={listItem.video_url}
                                    id=''
                                    className='w-full h-full'
                                    display='block'
                                    position='relative'
                                />
                                {/* <div className="absolute bottom-0 left-0 right-0 px-4 py-20 bg-news-gradient">
                  <p className="absolute bottom-0 p-7 text-white">
                    {listItem.caption} I1
                  </p>
                </div> */}
                            </div>
                        ) : (
                            <></>
                        )
                    )}

                    {list.slice(1, 5).map((listItem) =>
                        Event === "Pictures" ? (
                            <div className='relative h-44 text-left hover:cursor-pointer hover:scale-105 transition-all duration-500 bg-news-gradient'>
                                <img
                                    src={
                                        process.env.REACT_APP_BASE_URL +
                                        listItem.image_url
                                    }
                                    className=' h-40 w-full object-cover'
                                    alt='gallery img'
                                />

                                <div className='absolute bottom-0 left-0 right-0 px-4 py-20 bg-news-gradient'>
                                    <p className='absolute bottom-0 p-7 text-white'>
                                        {listItem.caption} I2
                                    </p>
                                </div>
                            </div>
                        ) : Event === "All" ? (
                            <div className='relative h-44 text-left hover:cursor-pointer hover:scale-105 transition-all duration-500 bg-news-gradient'>
                                <img
                                    src={
                                        process.env.REACT_APP_BASE_URL +
                                        listItem.image_url
                                    }
                                    className=' h-40 w-full object-cover'
                                    alt='gallery img'
                                />

                                <div className='absolute bottom-0 left-0 right-0 px-4 py-20 bg-news-gradient'>
                                    <p className='absolute bottom-0 p-7 text-white'>
                                        {listItem.caption} I2
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <></>
                        )
                    )}

                    {list.slice(5, 6).map((listItem) =>
                        Event === "Pictures" ? (
                            <div className='relative h-56 col-span-2 text-left place-content-center hover:cursor-pointer hover:scale-105 transition-all duration-500'>
                                <img
                                    src={
                                        process.env.REACT_APP_BASE_URL +
                                        listItem.image_url
                                    }
                                    className='w-[100%] h-[100%] object-cover'
                                    alt='gallery img'
                                />

                                <div className='absolute bottom-0 left-0 right-0 px-4 py-20 bg-news-gradient'>
                                    <p className='absolute bottom-0 p-7 text-white'>
                                        {listItem.caption} I3
                                    </p>
                                </div>
                            </div>
                        ) : Event === "All" ? (
                            <div className='relative h-56 col-span-2 text-left place-content-center hover:cursor-pointer hover:scale-105 transition-all duration-500'>
                                <img
                                    src={
                                        process.env.REACT_APP_BASE_URL +
                                        listItem.image_url
                                    }
                                    className='w-[100%] h-[100%] object-cover'
                                    alt='gallery img'
                                />

                                <div className='absolute bottom-0 left-0 right-0 px-4 py-20 bg-news-gradient'>
                                    <p className='absolute bottom-0 p-7 text-white'>
                                        {listItem.caption} I3
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <></>
                        )
                    )}

                    {list.slice(6, 8).map((listItem) =>
                        Event === "Pictures" ? (
                            <div className='relative row-span-2 text-left place-content-center hover:cursor-pointer hover:scale-105 transition-all duration-500'>
                                <img
                                    src={
                                        process.env.REACT_APP_BASE_URL +
                                        listItem.image_url
                                    }
                                    className='w-[100%] h-[100%] object-cover'
                                    alt='gallery img'
                                />

                                <div className='absolute bottom-0 left-0 right-0 px-4 py-20 bg-news-gradient'>
                                    <p className='absolute bottom-0 p-7 text-white'>
                                        {listItem.caption} I4
                                    </p>
                                </div>
                            </div>
                        ) : Event === "All" ? (
                            <div className='relative h-full col-span-2 row-span-2 text-left place-content-center hover:cursor-pointer hover:scale-105 transition-all duration-500'>
                                <Iframe
                                    url='https://www.youtube.com/embed/QWD0Kdoj2gs'
                                    id=''
                                    className='w-full h-full'
                                    display='block'
                                    position='relative'
                                />
                                {/* <div className="absolute bottom-0 left-0 right-0 px-4 py-20 bg-news-gradient">
                  <p className="absolute bottom-0 p-7 text-white">
                    {listItem.caption} I4
                  </p>
                </div> */}
                            </div>
                        ) : (
                            <></>
                        )
                    )}

                    {list.slice(8, 10).map((listItem) =>
                        Event === "Pictures" ? (
                            <div className='relative text-left place-content-center hover:cursor-pointer hover:scale-105 transition-all duration-500'>
                                <img
                                    src={
                                        process.env.REACT_APP_BASE_URL +
                                        listItem.image_url
                                    }
                                    className='w-[100%] h-[100%] object-cover'
                                    alt='gallery img'
                                />

                                <div className='absolute bottom-0 left-0 right-0 px-4 py-20 bg-news-gradient'>
                                    <p className='absolute bottom-0 p-7 text-white'>
                                        {listItem.caption} I5
                                    </p>
                                </div>
                            </div>
                        ) : Event === "All" ? (
                            <div className='relative text-left place-content-center hover:cursor-pointer hover:scale-105 transition-all duration-500'>
                                <img
                                    src={
                                        process.env.REACT_APP_BASE_URL +
                                        listItem.image_url
                                    }
                                    className='w-[100%] h-[100%] object-cover'
                                    alt='gallery img'
                                />

                                <div className='absolute bottom-0 left-0 right-0 px-4 py-20 bg-news-gradient'>
                                    <p className='absolute bottom-0 p-7 text-white'>
                                        {listItem.caption} I5
                                    </p>
                                </div>
                            </div>
                        ) : Event === "Videos" ? (
                            <div className='relative h-80 col-span-2 row-span-2 text-left place-content-center hover:cursor-pointer hover:scale-105 transition-all duration-500'>
                                <Iframe
                                    url='https://www.youtube.com/embed/QWD0Kdoj2gs'
                                    id=''
                                    className='w-[100%] h-[100%]'
                                    display='block'
                                    position='relative'
                                />
                                {/* <div className="absolute bottom-0 left-0 right-0 bg-news-gradient">
                  <p className="absolute bottom-0 p-7 text-white">
                    {listItem.caption} I5
                  </p>
                </div> */}
                            </div>
                        ) : (
                            <></>
                        )
                    )}
                </div>
            </div>
        </div>
    );
};
export default Othergallery;
