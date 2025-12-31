import React, { useState, useRef } from "react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useMediaQuery } from "react-responsive";
import { useHistory } from "react-router-dom";
import NoIdSms from "../noidsms/noidsms";
import NoIdMini from "../noidmini/noidmini";
import LostNum from "../lostnum/lostnum";
import infoIcon from "../../../../assets/Info-icon.png";
import Other from "../other/other";
import { send } from "emailjs-com";
import axios from "axios";

// import { send } from "emailjs-com";

export const settoback = (e) => {
    e.preventDefault();
    setHideForm(false);
};

const Body = () => {
    const isDesktopOrLaptop = useMediaQuery({
        query: "(min-width: 1224px)",
    });

    const { t } = useTranslation();
    const [toSend, setToSend] = useState({
        name: "",
        email: "",
        comments: "",
    });
    const [token, setToken] = useState(null);
    const captchaRef = useRef(null);

    const onLoad = () => {
        // this reaches out to the hCaptcha JS API and runs the
        // execute function on it. you can use other functions as
        // documented here:
        // https://docs.hcaptcha.com/configuration#jsapi
        captchaRef.current.execute();
    };

    const [selectedOption, setSelectedOption] = useState("");
    const [hideForm, setHideForm] = useState(false);
    const [form1, setForm1] = useState(false);
    const [form2, setForm2] = useState(false);
    const [form3, setForm3] = useState(false);
    const [loading, setLoading] = useState(false);

    const [other, setOther] = useState(false);
    const [dyName, setDyname] = useState("Next");

    function handleOtherRadio(event) {
        setSelectedOption(event.target.value);
        setOther(true);
        setDyname("Submit");
    }

    const [emailSent, setEmailSent] = useState(false);

    const [formData, setFormData] = useState({});

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        console.log(name);

        // if (name === "phone") { // check if the field name is "phonenumber"
        //   const phoneRegex = /^\d{10}$/; // regex pattern for 10-digit phone number
        //   if (!phoneRegex.test(value)) {
        //     alert("Invalid phone number");
        //     return; // exit the function if the phone number is invalid
        //   }
        // }

        // check if the value is not an empty string
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));
    };
    function handleOptionChange(event) {
        setSelectedOption(event.target.value);
        // setOther(false);
        // setDyname("Next");
        const value = event.target.value;
        const name = event.target.name;
        if (value === "other") {
            const otherIssueType = prompt("Please specify the issue type:");
            setFormData({ ...formData, [name]: otherIssueType });
            setOther(true);
            setDyname("Submit");
        } else {
            setFormData({ ...formData, [name]: value });
            setOther(false);
            setDyname("Next");
        }
        // console.log(selectedOption);
    }

    useEffect(() => {
        if (form1 == true || form2 == true || form3 == true) {
            setHideForm(true);
        }
    }, [form1, form2, form3]);

    useEffect(() => {
        console.log(formData);

        if (emailSent) {
            const phoneRegex = /^\d{10}$/; // Assumes the phone number should be exactly 12 digits
            // Allows only letters and spaces in the full name
            const ridRegex = /^\d{29}$/; // regex pattern for 10-digit phone number
            // if (!phoneRegex.test(formValues.registration_id)) {
            //   alert("Invalid regId");
            //   return; // exit the function if the phone number is invalid
            // }

            // Validate phone number
            const isPhoneValid = phoneRegex.test(formData.phone);

            // Validate full name

            // const isNameValid = nameRegex.test(formData.full_name);

            const isRidValid = ridRegex.test(formData.registration_id);
            // if (isRidValid) {
            //   console.log("why true");

            //   setLoading(true);
            // make API call to grievance portal
            // send(
            //   "service_07d82cj",
            //   "template_mt9yq8g",
            //   formData,
            //   "BYzVw6cheowHuAZxd"
            // )
            //   .then((response) => {
            //     console.log("Email Sent");
            //   })
            //   .catch((err) => {});
            // axios
            //   .post(
            //     "https://script.google.com/a/macros/id.et/s/AKfycbwymk7ZjdP9Ua4k5Q9OUO5FNCcIxUdub5bnSq24fa2Xpv48PPGW1OEW-nX-smtnzc4/exec",
            //     formData,
            //     {
            //       headers: {
            //         Accept: "*/*",
            //         "Content-Type": "application/json",
            //       },
            //       body: JSON.stringify(formData),
            //     }
            //   )
            //   .then((response) => {
            //     if (response.status === 200) {
            //       alert("Grievance submitted successfully!");
            //       window.location.reload();
            //     }
            //   })
            //   .catch((error) => {
            //     console.error(
            //       "There was a problem submitting the grievance:",
            //       error
            //     );
            //     alert(error);
            //   });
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
                        console.log("Data added to sheet.");

                        alert("Grievance submitted successfully!");
                        window.location.reload();
                    } else {
                        console.error("Error adding data to sheet.");
                    }
                })
                .catch((error) => {
                    console.error(error);
                });
            setFormData({});

            // else {
            //   alert(
            //     "Invalid inputs. Please make sure you fill in your phone number and make sure that your Reg ID is 29 digits"
            //   );
            // }
        }
        setEmailSent(false);
    }, [emailSent]);

    useEffect(() => {
        if (token) console.log(`hCaptcha Token: ${token}`);
    }, [token]);

    const onSubmit = (e) => {
        e.preventDefault();
        console.log("radio check");

        const issue = selectedOption;
        // console.log(issue);
        {
            issue == "sms not received"
                ? setForm1(true)
                : issue == "lost FIN"
                ? setForm2(true)
                : issue == "No id on mini"
                ? setForm3(true)
                : issue == "other"
                ? setForm3(true) // // replace this so that on type other it directly submits the content filled in textarea to <email>
                : "";
        }
    };

    function onLastSubmit() {
        // event.preventDefault();
        console.log("API CALL");
        console.log(formData);
    }

    function checkradio() {
        const radios = document.querySelectorAll(
            'input[type="radio"][name="issueType"]'
        );

        const isAnyRadioChecked = Array.from(radios).some(
            (radio) => radio.checked
        );

        // if (isAnyRadioChecked) {
        //   // If any radio button is checked, proceed with the form submission or next steps
        //   console.log("A radio button has been selected.");
        // } else {
        //   // If no radio button is checked, show an error message or prevent form submission
        //   console.log("Please select an issue type.");
        // }
    }
    const handleFormSubmit = (data) => {
        console.log("le submission");
        console.log(data.phone_number);
        setFormData((prevFormData) => ({ ...prevFormData, ...data }));
        setEmailSent(true);
    };
    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFormData((prevValues) => ({ ...prevValues, [name]: value }));
    };

    return (
        <div className='flex flex-row w-full justify-center px-48 py-10 pb-20'>
            <form
                onSubmit={onSubmit}
                className={`w-[85%] ${
                    !hideForm
                        ? ""
                        : "opacity-0 transition-opaci duration- ease-in-ou transfor -translate-x-ful hidden"
                }`}
            >
                <div className='flex flex-row w-[100%] px-20 justify-center shadow-2xl rounded-md mt-20  overflow-hidden'>
                    <div className='flex flex-col w-full gap-7 p-5'>
                        <div className='flex absolute bg-MetallicBlue w-[18%] justify-center -mt-10 rounded-sm text-white py-2'>
                            <img
                                src={infoIcon}
                                className='flex h-5 mt-1 pr-2'
                                alt='fireSpot'
                            />
                            <h3 className='text-[#ff0000]'>*</h3>
                            <p className='pl-2'> {t("help-body-title")}</p>
                        </div>
                        <div className='flex flex-col w-full gap-10 pt-10'>
                            <div className='flex w-full'>
                                <div className='flex w-full'>
                                    <div className='flex w-[20%]'>
                                        <h3>{t("help-body-fullname")}</h3>
                                        <h3 className='pl-1 text-[#ff0000]'>
                                            *
                                        </h3>
                                    </div>
                                    <div className='flex w-[80%] justify-end'>
                                        <input
                                            className='border-2 w-full rounded-sm pl-2 opacity-25 focus:opacity-100 text-b'
                                            type='text'
                                            name='full_name'
                                            value={formData.full_name}
                                            onChange={handleFormChange}
                                            required
                                        />
                                    </div>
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
                                        value={formData.phone_number}
                                        onChange={handleFormChange}
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-col w-full'>
                            <div className='flex w-full'>
                                <div className='flex w-[20%]'>
                                    <h2>{t("help-body-issue")}</h2>
                                    <h3 className='pl-1 text-[#ff0000]'>*</h3>
                                </div>
                                <p className='w-[80%] font-semibold'>
                                    {t("help-body-issue-text")}
                                </p>
                            </div>
                            <div className='flex full font-medium opacity-90'>
                                <div className='w-[20%]'></div>
                                <div className='w-[80%]'>
                                    <ul>
                                        <li>
                                            <input
                                                type='radio'
                                                name='issueType'
                                                required
                                                className='mr-3'
                                                value={"sms not received"}
                                                onClick={handleOptionChange}
                                            />
                                            <label for='issueType'>
                                                {t("help-body-issue1")}
                                            </label>
                                        </li>
                                        <li>
                                            <input
                                                type='radio'
                                                name='issueType'
                                                required
                                                className='mr-3'
                                                value={"lost FIN"}
                                                onClick={handleOptionChange}
                                            />
                                            <label for='issueType'>
                                                {" "}
                                                {t("help-body-issue2")}
                                            </label>
                                        </li>

                                        <li>
                                            <input
                                                type='radio'
                                                name='issueType'
                                                required
                                                className='mr-3'
                                                value={"No id on mini"}
                                                onClick={handleOptionChange}
                                            />
                                            <label for='issueType'>
                                                {t("help-body-issue3")}
                                            </label>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <button
                            type='submit'
                            className='border rounded-lg py-1 w-[18%] ml-40 bg-MetallicBlue text-white hover:bg-green hover:text-MetallicBlue transition-all duration-200 hover:scale-105'
                        >
                            {dyName}
                        </button>
                    </div>
                </div>
            </form>

            <form
                className={`w-[85%] ${
                    form1
                        ? "opacity-100 transition-opacit duration-150 ease-in-out "
                        : "hidden"
                }`}
            >
                <NoIdSms
                    handleHideForm={() => {
                        setHideForm(false);
                        setForm1(false);
                        setForm2(false);
                        setForm3(false);
                    }}
                    handleFormSubmit={handleFormSubmit}
                    isLoading={loading}
                />
            </form>

            <form
                className={`w-[85%] ${
                    form2
                        ? "opacity-100 transition-opacit duration-150 ease-in-out "
                        : "hidden"
                }`}
            >
                <LostNum
                    handleHideForm={() => {
                        setHideForm(false);
                        setForm1(false);
                        setForm2(false);
                        setForm3(false);
                    }}
                    handleFormSubmit={handleFormSubmit}
                />
            </form>

            <form
                className={`w-[85%] ${
                    form3
                        ? "opacity-100 transition-opacity duration-150 ease-in-out "
                        : "hidden"
                }`}
            >
                <NoIdMini
                    handleHideForm={() => {
                        setHideForm(false);
                        setForm1(false);
                        setForm2(false);
                        setForm3(false);
                    }}
                    handleFormSubmit={handleFormSubmit}
                />
            </form>

            {/* <form
        onSubmit={onLastSubmit}
        className={`w-[85%] ${
          form3
            ? "opacity-100 transition-opacity duration-150 ease-in-out "
            : "hidden"
        }`}
      >
        <Other
          handleHideForm={() => {
            setHideForm(false);
            setForm1(false);
            setForm2(false);
            setForm3(false);
          }}
        />
      </form> */}

            {/* <div
          className={`${
            form2
              ? "opacity-100 transition-opacity duration-1000 ease-in-out"
              : "hidden"
          }`}
        >
          <form onSubmit={onLastSubmit}>
            <div className="flex w-full h-full bg-darkorange">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores
              nisi officia numquam. Commodi aperiam dolorum, odit perferendis
              veniam suscipit, numquam asperiores id deleniti beatae quo. Harum,
              amet voluptatum. Assumenda, obcaecati.
            </div>

            <button type="submit">Submit</button>
          </form>
        </div> */}
        </div>
    );
};

export default Body;
