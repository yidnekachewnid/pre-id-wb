import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import { useTranslation } from "react-i18next";

const Hero = ({ handleSearchFaq }) => {
    const { t } = useTranslation();
    return (
        <>
            <div className=''>
                <header class='bg-footer bg-cover bg-center '>
                    <div class='grid grid-cols-1 gap-16 px-6 py-20 '></div>
                    <div className='p-6  flex justify-center items-center '>
                        <div className='flex items-center w-[30%]'>
                            <input
                                onChange={(e) => handleSearchFaq(e)}
                                className='block w-full rounded-3xl py-2 text-lg text-gray-500  placeholder-gray-400 bg-white appearance-none pl-8 pr-48'
                                placeholder='Search your questions....'
                            />
                            <SearchIcon className='-ml-9' />
                        </div>

                        <div className='flex flex-col justify-center items-center mb-12 '>
                            <h1 className=' self-start ml-2 lg:px-24  text-7xl  text-white  font-light  '>
                                {t("faq-welcome")}
                            </h1>
                            <h1 className=' lg:px-24 py-2  lg:text- text-6xl   text-white  font-light'>
                                <span className='text-[#12d2ad] px-2  font-bold'>
                                    {t("faq-nid-online")}
                                </span>{" "}
                                {t("faq-helpdesk")}
                            </h1>
                        </div>
                    </div>
                </header>
            </div>
        </>

        //     <div className='grid grid-rows-2 gap-36 bg-right-bottom bg-cover h-[40vh] grid-col-1 bg-green bg-footer'>

        //       {/* <div class="grid grid-cols-1 gap-16 px-6  py-60 bg-green">

        //       </div> */}

        // <div className='h-[50%]'></div>

        //       <div className="flex pl-10 text-5xl md:justify-start ">
        //                 <h1 className="pr-2 mb-0 text-white"> Who</h1>
        //                 <h1 className=" pb-7 text-green"> We </h1>
        //                 <h1 className='mb-0 ml-2 text-white ' > are </h1>
        //               </div>
        //     </div>
    );
};

export default Hero;
