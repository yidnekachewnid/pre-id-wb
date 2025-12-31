import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import infoIcon from "../../../assets/Info-icon.png";
import axios from "axios";
import { demoFields } from "./fields";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
// import ReCAPTCHA from "react-google-recaptcha";
import Form from './Form/Form';

const Body = () => {
    const { i18n, t } = useTranslation();
    const navigate = useNavigate();
    const [emailSent, setEmailSent] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({});
    const [buttonLoading, setButtonLoading] = useState(false);
    const handleChange = (e) => {
        const value =
            e.target.type === "checkbox" ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };
    const [message, setMessage] = useState("");
    const [captchaMessage, setCaptchaMessage] = useState(false);
    const handleCaptchaNotSolvedBeforFormSubmition = (e) => {
        e.preventDefault(); // Prevents the default form submission behavior
        setCaptchaMessage(true);
    };
    const recaptchaKey = process.env.REACT_APP_RECAPTCHA;
    const [captchaSolved, setCaptchaSolved] = useState(false);
    const handleRecaptcha = () => {
        setCaptchaSolved(true);
    };
    const handleResetRecaptch = () => {
        setCaptchaSolved(false);
    };
    const handleSubmit = (e) => {
        e.preventDefault(); // Prevents the default form submission behavior
        setCaptchaMessage(false);
        setButtonLoading(true);
        console.log(formData);
        for (const key in formData) {
            if (key === "registration_id") {
                // Validate if the input is a 29-digit numeric character
                if (!/^\d{29}$/.test(formData[key]) || formData[key] == "") {
                    // Show alert if validation fails
                    alert(
                        "Please enter a 29-digit numeric character for registration ID."
                    );
                    setButtonLoading(false);
                    return; // Exit handleSubmit function without submitting
                }
            }
        }
        fetch(process.env.REACT_APP_WEB_URL, {
            redirect: "follow",
            method: "POST",
            body: JSON.stringify(formData),
            headers: {
                "Content-Type": "text/plain;charset=utf-8",
            },
        })
            .then((response) => {
                if (response.ok) {
                    // i18next.language === "en"
                    //     ? setMessage("Grievance submitted successfully!")
                    //     : setMessage("ቅሬታዎት ተልዃል::");
                    setButtonLoading(false);
                    alert(
                        i18n.language === "amh"
                            ? " ቅሬታዎ ወይም ጥያቄዎ በተሳካ ሁኔታ ተልኳዋል:: ለማንኛዉም ጥያቄ ወይም ቅሬታ ከሰኞ እስከ ቅዳሜ 2:30 - 11:30 ያገኙናል::"
                            : "We will process your request promptly. For any requests, we are available from Monday to Saturday 8:30am-5:30pm"
                    );
                    navigate("/", { replace: true });
                } else {
                    setButtonLoading(false);
                    console.error("Error adding data to sheet.");
                    alert(
                        i18n.language === "amh"
                            ? "ቅሬታዎ በስትክክል አልተላከም፣ እባክዎን ደግመዉ ይሞክሩ።"
                            : "There was a problem submitting the grievance:"
                    );
                }
            })
            .catch((error) => {
                setButtonLoading(false);
                console.error(error);
            });
        setFormData({});
    };
    // useEffect(() => {
    //     setTimeout(() => {
    //         setMessage("");
    //     }, 3000);
    // }, [message]);
    const renderFormField = (field) => {
        if (field.parent && formData.issueType !== field.parent) {
            return null; // Don't render this field if the parent condition is not met
        }
        switch (field.type) {
            case "text":
                return (
                    <input
                        className='border-2 w-full rounded-sm opacity-25 focus:opacity-100 px-2 py-0.5'
                        type='text'
                        name={field.name}
                        placeholder={t(field.placeholder)}
                        required={field.mandatory}
                        value={formData[field.name] || ""}
                        onChange={handleChange}
                        readOnly={field.readOnly}
                        disabled={buttonLoading}
                    />
                );
            case "checkbox":
                return (
                    <input
                        type='checkbox'
                        name={field.name}
                        required={field.mandatory}
                        checked={formData[field.name] || false}
                        onChange={handleChange}
                        disabled={buttonLoading}
                    />
                );
            case "radio":
                return field.options.map((option, index) => (
                    <div
                        className='space-x-2'
                        key={option.value + JSON.stringify(index)}
                    >
                        <input
                            type='radio'
                            name={field.name}
                            value={option.value}
                            required={field.mandatory}
                            checked={formData[field.name] === option.value}
                            onChange={handleChange}
                            disabled={buttonLoading}
                        />
                        <label key={option.value}>{t(option.label)}</label>
                    </div>
                ));
            case "select":
                return (
                    <select
                        name={field.name}
                        value={formData[field.name] || ""}
                        onChange={handleChange}
                        disabled={buttonLoading}
                    >
                        {field.options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {t(option.label)}
                            </option>
                        ))}
                    </select>
                );
            default:
                return null;
        }
    };

    useEffect(() => {
        if (emailSent) {
            console.log(formData);
            console.log("sent");
        }
        setEmailSent(false);
    }, [emailSent]);
    return (
        <>
            <div className='relative flex flex-row w-full justify-center md:px-20 lg:px-48 py-10 pb-20'>
                {message && (
                    <div className='absolute top-5 mx-auto max-w-[500px] w-full shadow-md  rounded-md py-5 text-center text-black'>
                        {message}
                    </div>
                )}
            <Form/>
            </div>
        </>
    );
};
export default Body;
