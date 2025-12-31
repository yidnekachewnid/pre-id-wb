import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { settoback } from "../body/body";
import infoIcon from "../../../../assets/Info-icon.png";
import { useMediaQuery } from "react-responsive";
import { useTranslation } from "react-i18next";

// const settoback = (e) => {
//     e.preventDefault();
//     setHideForm(false);
//   };

const NoIdMini = ({ handleHideForm, handleFormSubmit }) => {
    const { t } = useTranslation();
    const isDesktopOrLaptop = useMediaQuery({
        query: "(min-width: 1224px)",
    });
    const [formValues, setFormValues] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFormValues((prevValues) => ({ ...prevValues, [name]: value }));
    };

    const handleSubmit = (event) => {
        setIsLoading(true);
        console.log("submmiting form values");
        event.preventDefault();
        handleFormSubmit(formValues);
    };

    return (
        <>
            {isDesktopOrLaptop ? (
                <div className='flex flex-row w-[100%] px-20  shadow-2xl rounded-md mt-20  overflow-hidden'>
                    <div className='flex absolute bg-MetallicBlue w-[32%] justify-center -mt-5  rounded-sm text-white py-2'>
                        <img
                            src={infoIcon}
                            className='flex h-5 mt-1 pr-2'
                            alt='fireSpot'
                        />
                        (<h3 className='text-[#ff0000]'>*</h3>)
                        <p className='pl-2'>{t("help-body-issue3")}</p>
                    </div>
                    <div className='flex flex-col w-full justify-center  my-4 mt-14 py-4 gap-6'>
                        <div className='flex w-full justify-end'>
                            <h2 className='flex w-[80%] font-semibold justify-start italic'>
                                {t("help-body-issue-text2")}
                            </h2>
                        </div>

                        {/* <div className="flex w-full">
              <div className="flex w-[20%]">
                <h3>{t("help-phone")}</h3>
                <h3 className="pl-1 text-[#ff0000]">*</h3>
              </div>
              <div className="flex w-[80%] justify-end">
                <input
                  className="border-2 w-full rounded-sm pl-2 opacity-25 focus:opacity-100"
                  type="text"
                  name="phone_number"
                  value={formValues.phone_number || ""}
                  onChange={handleInputChange}
                  pattern="^[a-zA-Z- ]+$"
                  required
                />
              </div>
            </div> */}
                        <div className='flex w-full'>
                            <div className='flex w-[19%]'>
                                <h3>
                                    {t("help-uin")}
                                    <span className='text-[#ff0000] pl-3'>
                                        *
                                    </span>
                                </h3>
                            </div>
                            <div className='flex w-[80%] justify-end'>
                                <input
                                    className='border-2 w-full rounded-sm pl-2 opacity-25 focus:opacity-100'
                                    type='text'
                                    name='uin'
                                    value={formValues.uin || ""}
                                    onChange={handleInputChange}
                                    pattern='^[a-zA-Z- ]+$'
                                    required
                                />
                            </div>
                        </div>
                        <div className='flex w-full'>
                            <div className='flex w-[19%]'>
                                <h3>{t("help-rid")}</h3>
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

                        <div className='flex w-full justify-end'>
                            {/* <h2 className="flex w-[80%] font-semibold justify-start">
                A copy of your responses will be emailed to the address you
                provided.
              </h2> */}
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
                                    onClick={handleSubmit}
                                    className='border rounded-lg py-1 w-[20%] bg-MetallicBlue text-white hover:bg-green hover:text-MetallicBlue transition-all duration-200 hover:scale-105'
                                    // onClick={settoback}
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
                    <div className='flex absolute bg-MetallicBlue w-[95%] justify-center -ml-5 -mt- rounded-full text-white py-2'>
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
                            {t("help-body-issue3")}
                        </p>
                    </div>
                    <div className='flex flex-col w-full  my-4 mt-10 py-4 gap-10'>
                        <div className='flex w-full text-center'>
                            <h2 className='flex w-[100%] font-semibold leading-5 italic'>
                                {t("help-body-issue-text2")}
                            </h2>
                        </div>

                        <div className='flex flex-col w-full shadow-md py-6 px-4'>
                            <div className='flex w-full'>
                                <h3>
                                    {t("help-uin")}
                                    <span className='text-[#ff0000] pl-3'>
                                        *
                                    </span>
                                </h3>
                            </div>
                            <div className='flex w-full justify-end'>
                                <input
                                    className='border-b w-full rounded-sm pl-2 opacity-25 focus:opacity-100'
                                    type='text'
                                    name='registration_id'
                                    value={formValues.uin || ""}
                                    onChange={handleInputChange}
                                    pattern='^[a-zA-Z- ]+$'
                                    required
                                />
                            </div>
                        </div>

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

                        <div className='flex w-full text-center '>
                            <h2 className='flex w-full font-semibold'></h2>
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
                                    onClick={handleSubmit}
                                    className='border rounded-lg py-1 w-[40%] bg-MetallicBlue text-white hover:bg-green hover:text-MetallicBlue transition-all duration-200 hover:scale-105'
                                    // onClick={settoback}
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

export default NoIdMini;
