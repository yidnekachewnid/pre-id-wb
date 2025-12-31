'use client'; // Ensure this is at the top for client-side rendering
import React, { useState, useEffect } from 'react';
import demoFields from './fields';
import { Navigate, useNavigate } from 'react-router';
import infoIcon from '../../../../assets/Info-icon.png';

import  { useTranslation } from 'react-i18next';
// import i18n from '../../../i18n/config';


const Form = () => {

  // const Router = typeof window !== 'undefined' ? require('next/router').useRouter :()=>({})
//   const router = Router();
  const { i18n, t } = useTranslation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [message, setMessage] = useState("");
  let router;
  if (typeof window !== 'undefined') {
    router = useRouter();
  }

  const handleChange = (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setButtonLoading(true);
    console.log(formData);

    const {
      full_name,
      phone_number,
      registration_id,
    } = formData;
    const captcha_token = captchaRef.current.getValue();
    for (const key in formData) {
      if (key === "registration_id") {
        if (!/^\d{29}$/.test(formData[key]) || formData[key] === "") {
          alert("Please enter a 29-digit numeric character for registration ID.");
          setButtonLoading(false);
          return;
        }
      }
    }

    try {
      console.log("sending data");
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/submit_form/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            full_name,
            phone_number,
            registration_id,
            captcha_token,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        // Form submission successful
        alert(t(data.success));
        setButtonLoading(false);
        navigate("/", { replace: true });

        // Handle any other actions you want to take upon successful submission
      } else {
        // Form submission failed, handle error
        alert("An error occurred during form submission.");
        setButtonLoading(false);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred during form submission. Please try again.");
      setButtonLoading(false);
    }
    setFormData({});
  };

  const renderFormField = (field) => {
    if (field.parent && formData.issueType !== field.parent) {
      return null; 
    }

    switch (field.type) {
      case "text":
        return (
          <input
            className='border-2 w-full rounded-sm opacity-25 focus:opacity-100 px-2 py-0.5'
            type='text'
            name={field.name}
            placeholder={field.placeholder}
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
            <label key={option.value}>{option.label}</label>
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
                {option.label}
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
  console.log(i18n.language); // Log the current language
console.log(t("help-body-title")); // Replace "help-body-title" with a key from your translations


  return (
    <div>
      {message && (
        <div>
          {message}
        </div>
      )}
     <form
                    className='w-[85%]'
                    onSubmit={handleSubmit}
                    // onSubmit={
                    //     captchaSolved
                    //         ? handleSubmit
                    //         : handleCaptchaNotSolvedBeforFormSubmition
                    // }
                >
                    <div className='flex flex-row w-full lg:px-20 justify-center shadow-2xl rounded-md mt-20  overflow-hidden'>
                        <div className='flex flex-col w-full gap-7 p-5'>
                            <div className='flex absolute bg-MetallicBlue w-fit px-2 md:w-[18%] justify-center -mt-10 rounded-sm text-white py-2'>
                                <img
                                    src={infoIcon}
                                    className='flex h-5 mt-1 pr-2'
                                    alt='fireSpot'
                                />
                                <h3 className='text-[#ff0000]'>*</h3>
                                <p className='pl-2'> {t("help-body-title")}</p>
                            </div>
                            <div className='pt-5'></div>
                            {demoFields.map((field, index) =>
                                index <= 2 ? (
                                    <div
                                        className='flex flex-col md:flex-row w-full gap-2'
                                        key={index}
                                    >
                                        <label>{field.label}</label>
                                        <div className='flex w-full md:max-w-[20%]'>
                                            <h3 className='md:w-full'>
                                                {t(field.label)}
                                                {field.label}
                                                <span className='pl-1 text-[#ff0000]'>
                                                    *
                                                </span>
                                            </h3>
                                        </div>
                                        <div
                                            className={`flex ${
                                                index === 2
                                                    ? "flex-col gap-2"
                                                    : "justify-end"
                                            } w-full`}
                                        >
                                            {renderFormField(field)}
                                        </div>
                                    </div>
                                ) : (
                                    formData?.issueType &&
                                    field.parent.toLowerCase() ===
                                        formData?.issueType?.toLowerCase() && (
                                        <div
                                            className='flex flex-col md:flex-row w-full gap-2'
                                            key={index}
                                        >
                                            {/* <label>{field.label}</label> */}
                                            <div className='flex w-full md:max-w-[20%]'>
                                                <h3 className='w-full'>
                                                    {/* {t(field.label)} */}
                                                    {field.label}
                                                </h3>
                                            </div>
                                            <div
                                                className={`flex ${
                                                    index === 2
                                                        ? "flex-col gap-2"
                                                        : "justify-end"
                                                } w-full `}
                                            >
                                                {renderFormField(field)}
                                            </div>
                                        </div>
                                    )
                                )
                            )}
                            {/* <div className='flex flex-col items-center'>
                                <ReCAPTCHA
                                    onChange={handleRecaptcha}
                                    onErrored={handleResetRecaptch}
                                    onExpired={handleResetRecaptch}
                                    sitekey={recaptchaKey}
                                    className='w-auto h-auto'
                                />
                                {captchaMessage && (
                                    <p className='text-center text-[red] w-full'>
                                        Please solve the captcha
                                    </p>
                                )}
                            </div> */}

                            <button
                                type='submit'
                                className='border rounded-lg py-1.5 w-fit px-4 mx-auto bg-MetallicBlue text-white hover:bg-green hover:text-MetallicBlue transition-all duration-200 hover:scale-105'
                            >
                                {buttonLoading ? (
                                    <div className='w-full px-5'>
                                        {/* <AiOutlineLoading3Quarters className='animate-spin text-xl' /> */}
                                    </div>
                                ) : (
                                    "Submit"
                                )}
                            </button>
                        </div>
                    </div>
                    {/* Add other form elements like submit button here */}
                </form>
    </div>
  );
};

export default Form;
