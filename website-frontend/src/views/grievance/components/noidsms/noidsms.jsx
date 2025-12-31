import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { settoback } from "../body/body";
import infoIcon from "../../../../assets/Info-icon.png";
import { useMediaQuery } from "react-responsive";
import { useTranslation } from "react-i18next";

const NoIdSms = ({ handleHideForm, handleFormSubmit, isLoading }) => {
    const { t } = useTranslation();
    const isDesktopOrLaptop = useMediaQuery({
        query: "(min-width: 1224px)",
    });
    const [formValues, setFormValues] = useState({});
    // const [isLoading, setIsLoading] = useState(false);

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFormValues((prevValues) => ({ ...prevValues, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        handleFormSubmit(formValues);
    };

    return (
        <>
            {isDesktopOrLaptop ? (
                <div className='flex flex-row w-[100%] px-20  shadow-2xl rounded-md mt-20  overflow-hidden'>
                    <div className='flex absolute bg-MetallicBlue w-[30%] justify-center -mt-5  rounded-sm text-white py-2'>
                        <img
                            src={infoIcon}
                            className='flex h-5 mt-1 pr-2'
                            alt='fireSpot'
                        />
                        (<h3 className='text-[#ff0000]'>*</h3>)
                        <p className='pl-2'>{t("help-body-issue1")}</p>
                    </div>
                    <div className='flex flex-col w-full justify-center  my-4 mt-14 py-4 gap-6'>
                        <div className='flex w-full justify-end'>
                            <h2 className='flex w-[80%] font-semibold justify-start italic'>
                                {t("help-body-issue-text2")}
                            </h2>
                        </div>

                        <div className='flex w-full'>
                            <div className='flex w-[20%]'>
                                <h3> {t("help-rid")}</h3>
                            </div>
                            <div className='flex w-[80%] justify-end'>
                                <input
                                    className='border-2 w-full rounded-sm pl-2 opacity-25 focus:opacity-100'
                                    type='text'
                                    name='registration_id'
                                    value={formValues.registration_id || ""}
                                    onChange={handleInputChange}
                                    pattern='^[a-zA-Z- ]+$'
                                />
                            </div>
                        </div>

                        <div className='flex w-full'>
                            <div className='flex w-[20%]'>
                                <h3>
                                    {t("help-phone")}
                                    <span className='text-[#ff0000] pl-3'>
                                        *
                                    </span>
                                </h3>
                            </div>
                            <div className='flex w-[80%] justify-end'>
                                <input
                                    className='border-2 w-full rounded-sm pl-2 opacity-25 focus:opacity-100'
                                    type='phone'
                                    name='phone_number'
                                    value={formValues.phone_number}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className='flex w-full'>
                            <div className='flex w-[20%]'>
                                <h3>{t("help-center")}</h3>
                            </div>
                            <div className='flex w-[80%] justify-end'>
                                <input
                                    className='border-2 w-full rounded-sm pl-2 opacity-25 focus:opacity-100'
                                    type='text'
                                    name='registration_location'
                                    value={
                                        formValues.registration_location || ""
                                    }
                                    pattern='^[a-zA-Z- ]+$'
                                    onChange={handleInputChange}
                                />
                            </div>
                        </div>

                        <div className='flex w-full justify-end'>
                            <h2 className='flex w-[80%] font-semibold justify-start'></h2>
                        </div>
                        <div className='flex w-full justify-end'>
                            <div className='flex w-[80%] font-semibold justify-start gap-9'>
                                <button
                                    type='button'
                                    className='border rounded-lg py-1 w-[20%] bg-MetallicBlue text-white hover:bg-green hover:text-MetallicBlue transition-all duration-200 hover:scale-105'
                                    onClick={handleHideForm}
                                >
                                    Previous
                                </button>
                                <button
                                    className='border rounded-lg py-1 w-[20%] bg-MetallicBlue text-white hover:bg-green hover:text-MetallicBlue transition-all duration-200 hover:scale-105'
                                    // onClick={settoback}
                                    onClick={handleSubmit}
                                >
                                    {isLoading ? (
                                        <div className='flex justify-center items-center'>
                                            <div className='w-8 h-8 border-2 border-t-[transparent] border-MetallicBlue rounded-full animate-spin'></div>
                                        </div>
                                    ) : (
                                        "Submit"
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className='flex mt-4'>
                    <div className='flex absolute bg-MetallicBlue w-[93%] justify-center -ml-3 -mt- rounded-full text-white py-2'>
                        {/* <img src={infoIcon} className="flex h-5 mt-1 pr-2" alt="fireSpot" /> */}
                        {/* (<h3 className="text-[#ff0000]">*</h3>) */}
                        <input
                            type='radio'
                            name='selected'
                            id=''
                            checked
                            className='bg-green border-2 border-green'
                        />
                        <p className='pl-2 py-1 text-xs'>
                            {t("help-body-issue1")}
                        </p>
                    </div>
                    <div className='flex flex-col w-full  my-4 mt-10 py-4 gap-10'>
                        <div className='flex w-full text-center'>
                            <h2 className='flex w-[100%] font-semibold leading-5 italic'>
                                {t("help-body-issue-text2")}
                            </h2>
                        </div>

                        {/* <div className="flex flex-col w-full shadow-md py-6 px-4">
              <div className="flex w-full">
                <h3>Registered Date</h3>
               
              </div>
              <div className="flex w-full justify-start">
                <input
                  className="border-b w-full rounded-sm pl-2 text-start opacity-25 focus:opacity-100"
                  type="date"
                  name="registered_date"
                  value={formValues.registered_date || ""}
                  onChange={handleInputChange}
                
                />
              </div>
            </div> */}

                        <div className='flex flex-col w-full shadow-md py-6 px-4'>
                            <div className='flex w-full'>
                                <h3>{t("help-rid")}</h3>
                            </div>
                            <div className='flex w-full justify-end'>
                                <input
                                    className='border-b w-full rounded-sm pl-2 opacity-25 focus:opacity-100'
                                    type='text'
                                    name='registration_id'
                                    value={formValues.registration_id || ""}
                                    onChange={handleInputChange}
                                    pattern='^[a-zA-Z- ]+$'
                                />
                            </div>
                        </div>

                        <div className='flex flex-col w-full shadow-md py-6 px-4'>
                            <div className='flex w-full'>
                                <h3>{t("help-center")}</h3>
                            </div>
                            <div className='flex w-full justify-end'>
                                <input
                                    className='border-b w-full rounded-sm pl-2 opacity-25 focus:opacity-100'
                                    type='text'
                                    name='registration_location'
                                    value={
                                        formValues.registration_location || ""
                                    }
                                    onChange={handleInputChange}
                                    pattern='^[a-zA-Z- ]+$'
                                />
                            </div>
                        </div>

                        <div className='flex w-full text-center '>
                            {/* <h2 className="flex w-full font-semibold">
                A copy of your responses will be emailed to the address you
                provided.
              </h2> */}
                        </div>
                        <div className='flex w-full items-center justify-center'>
                            <div className='flex w-full font-semibold items-center justify-center gap-6'>
                                <button
                                    type='button'
                                    className='border rounded-lg py-1 w-[40%] bg-MetallicBlue text-white hover:bg-green hover:text-MetallicBlue transition-all duration-200 hover:scale-105'
                                    onClick={handleHideForm}
                                >
                                    Previous
                                </button>
                                <button
                                    className='border rounded-lg py-1 w-[40%] bg-MetallicBlue text-white hover:bg-green hover:text-MetallicBlue transition-all duration-200 hover:scale-105'
                                    // onClick={settoback}
                                    onClick={handleSubmit}
                                >
                                    {isLoading ? (
                                        <div className='flex justify-center items-center'>
                                            <div className='w-8 h-8 border-2 border-t-[transparent] border-green rounded-full animate-spin'></div>
                                        </div>
                                    ) : (
                                        "Submit"
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default NoIdSms;
