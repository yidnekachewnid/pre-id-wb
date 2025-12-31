import React from "react";
import { useState } from "react";
import {
    Accordion,
    AccordionHeader,
    AccordionBody,
} from "@material-tailwind/react";

function Icon({ id, open }) {
    return (
        <svg
            xmlns='http://www.w3.org/2000/svg'
            className={`${
                open ? "rotate-180" : ""
            } h-5 w-5 transition-transform `}
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
            strokeWidth={2}
        >
            <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M19 9l-7 7-7-7'
            />
        </svg>
    );
}

const Demographic = ({ userData }) => {
    const [open, setOpen] = useState(false);
    const handleOpen = () => {
        setOpen(!open);
    };

    const customAnimation = {
        mount: { scale: 1 },
        unmount: { scale: 0.9 },
    };
    return (
        <div className='px-10'>
            <Accordion
                icon={<Icon open={open} />}
                className=' px-5 mb-12 border-MetallicBlue rounded-lg border'
                open={open}
                animate={customAnimation}
            >
                <AccordionHeader
                    className='py-2.5'
                    onClick={() => handleOpen()}
                    onMouseEnter={() => handleOpen()}
                    onMouseLeave={() => handleOpen()}
                >
                    <div className='w-full text-lg leading-tight text-left   text-MetallicBlue font-bold  rounded-lg'>
                        Demographic Information
                    </div>
                </AccordionHeader>
                <AccordionBody>
                    <div className=' text-MetallicBlue '>
                        <p className='font-light'>
                            Full Name:{" "}
                            <span className='font-bold'>
                                {userData.fullName_eng}
                            </span>
                        </p>
                        <p className='font-light'>
                            ሙሉ ስም:{" "}
                            <span className='font-bold'>
                                {userData.fullName_amh}
                            </span>
                        </p>
                        <hr className='my-2 border-MetallicBlue' />
                        <p className='font-light'>
                            Gender:{" "}
                            <span className='font-bold'>
                                {userData.gender_eng}
                            </span>
                        </p>
                        <p className='font-light'>
                            ጾታ:{" "}
                            <span className='font-bold'>
                                {userData.gender_amh}
                            </span>
                        </p>
                        <hr className='my-2 border-MetallicBlue' />
                        <p className='font-light'>
                            Phone Number:{" "}
                            <span className='font-bold'>{userData.phone}</span>
                        </p>
                        <hr className='my-2 border-MetallicBlue' />
                        <p className='font-light'>
                            Region:{" "}
                            <span className='font-bold'>
                                {userData.region_eng}
                            </span>
                        </p>
                        <p className='font-light'>
                            ክልል:{" "}
                            <span className='font-bold'>
                                {userData.region_amh}
                            </span>
                        </p>
                        <hr className='my-2 border-MetallicBlue' />
                        <p className='font-light'>
                            Zone:{" "}
                            <span className='font-bold'>
                                {userData.zone_eng}
                            </span>
                        </p>
                        <p className='font-light'>
                            ዞን:{" "}
                            <span className='font-bold'>
                                {userData.zone_amh}
                            </span>
                        </p>
                        <hr className='my-2 border-MetallicBlue' />
                        <p className='font-light'>
                            Woreda:{" "}
                            <span className='font-bold'>
                                {userData.woreda_eng}
                            </span>
                        </p>
                        <p className='font-light'>
                            ዞን:{" "}
                            <span className='font-bold'>
                                {userData.woreda_amh}
                            </span>
                        </p>
                        <hr className='my-2 border-MetallicBlue' />
                        <p className='font-light'>
                            Date of Birth:{" "}
                            <span className='font-bold'>
                                {userData.dateOfBirth_eng}
                            </span>
                        </p>
                        <p className='font-light'>
                            የትውልድ ቀን:{" "}
                            <span className='font-bold'>
                                {userData.dateOfBirth_et}
                            </span>
                        </p>
                        <hr className='my-2 border-MetallicBlue' />
                        <p className='font-light'>
                            Citizenship:{" "}
                            <span className='font-bold'>
                                {userData.citizenship_Eng}
                            </span>
                        </p>
                        <p className='font-light'>
                            ዜግነት:{" "}
                            <span className='font-bold'>
                                {userData.citizenship_amh}
                            </span>
                        </p>
                    </div>
                </AccordionBody>
            </Accordion>
        </div>
    );
};
export default Demographic;
