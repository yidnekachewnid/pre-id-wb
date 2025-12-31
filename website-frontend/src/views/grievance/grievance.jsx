import React, { useState } from "react";
import axios from "axios";

const GrievanceForm = () => {
    const [clientName, setClientName] = useState("");
    const [clientEmail, setClientEmail] = useState("");
    const [grievanceType, setGrievanceType] = useState("");
    const [details, setDetails] = useState("");

    const handleInputChange = (event) => {
        const { name, value } = event.target;

        switch (name) {
            case "clientName":
                setClientName(value);
                break;
            case "clientEmail":
                setClientEmail(value);
                break;
            case "grievanceType":
                setGrievanceType(value);
                break;
            case "details":
                setDetails(value);
                break;
            default:
                break;
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const data = {
            client_name: clientName,
            email: clientEmail,
            grievance_type: grievanceType,
            details: details,
        };
        console.log(data);

        axios
            .post(
                process.env.REACT_APP_BASE_URL + "/api/resource/Grievance",
                data,
                {
                    headers: {
                        Accept: "*/*",
                        "Content-Type": "application/json",
                    },
                }
            )
            .then((response) => {
                if (response.status === 200) {
                    alert(
                        i18n.language === "amh"
                            ? "ቅሬታዎ ወይም ጥያቄዎ በተሳካ ሁኔታ ተልኳዋል:: ለማንኛዉም ጥያቄ ወይም ቅሬታ ከሰኞ እስከ ቅዳሜ 2:30 - 11:30 ያገኙናል::"
                            : "We will process your request promptly. For any requests, we are available from Monday to Saturday 8:30am-5:30pm"
                    );
                    setClientName("");
                    setClientEmail("");
                    setGrievanceType("");
                    setDetails("");
                }
            })
            .catch((error) => {
                alert(
                    i18n.language === "amh"
                        ? "ቅሬታዎ በስትክክል አልተላከም፣ እባክዎን ደግመዉ ይሞክሩ።"
                        : "There was a problem submitting the grievance."
                );
            });
    };

    return (
        <form className='max-w-md mx-auto mt-6' onSubmit={handleSubmit}>
            <div className='mb-4'>
                <label
                    className='block text-gray-700 font-bold mb-2'
                    htmlFor='clientName'
                >
                    Client Name
                </label>
                <input
                    className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                    id='clientName'
                    name='clientName'
                    type='text'
                    value={clientName}
                    onChange={handleInputChange}
                    required
                />
            </div>
            <div className='mb-4'>
                <label
                    className='block text-gray-700 font-bold mb-2'
                    htmlFor='clientEmail'
                >
                    Client Email
                </label>
                <input
                    className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                    id='clientEmail'
                    name='clientEmail'
                    type='email'
                    value={clientEmail}
                    onChange={handleInputChange}
                    required
                />
            </div>
            <div className='mb-4'>
                <label
                    className='block text-gray-700 font-bold mb-2'
                    htmlFor='grievanceType'
                >
                    Grievance Type
                </label>
                <select
                    className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                    id='grievanceType'
                    name='grievanceType'
                    value={grievanceType}
                    onChange={handleInputChange}
                    required
                >
                    <option value='' disabled>
                        Select a grievance type
                    </option>
                    <option value='SMS Resend'>SMS Resend</option>
                    <option value='Print Request'>ID not found</option>
                    <option value='ID not found'>Print Request</option>
                </select>
            </div>
            <div className='mb-4'>
                <label
                    className='block text-gray-700 font-bold mb-2'
                    htmlFor='details'
                >
                    Details
                </label>
                <textarea
                    className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                    id='details'
                    name='details'
                    rows='5'
                    value={details}
                    onChange={handleInputChange}
                    required
                ></textarea>
            </div>
            <div className='flex items-center justify-center'>
                <button
                    className=' bg-MetallicBlue hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline'
                    type='submit'
                >
                    Submit
                </button>
            </div>
        </form>
    );
};

export default GrievanceForm;
