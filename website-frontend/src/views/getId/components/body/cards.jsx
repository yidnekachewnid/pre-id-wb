import React, { useState } from "react";
import htmlToImage from "html-to-image";
import html2canvas from "html2canvas";
import * as ReactDOMServer from "react-dom/server";
import infoIcon from "../../../../assets/Info-icon.png";
import jsPDF from "jspdf";
//import PDFDocument from "pdfkit";
//import fs from "fs";
// import { PDFDocument, rgb, StandardFontValues } from "pdf-lib";
import { Buffer } from "buffer";
import axios from "axios";

const baseUrl = "https://mobile-mini.fayda.et";
const Cards = ({ userData, front, back, otp, accessToken, refreshToken }) => {
    const [isLoading, setIsLoading] = useState();
    const { PDFDocument, rgb } = PDFLib;

    async function fetchPDF() {
        try {
            let requestBody = {
                uin: userData.UIN,
                otp: otp,
            };
            let headers = {
                "Content-Type": "application/json",
                Authorization: "Bearer " + accessToken,
                "Refresh-Token": refreshToken,
            };

            const response = await axios.post(
                `${baseUrl}/fill_form`,
                requestBody,
                { headers, responseType: "blob" }
            );

            if (response.status !== 200) {
                alert("Failed to download");
                throw new Error("Failed to fetch user data");
            } else if (response.status === 401) {
                alert("Unauthorized! Please reload again from telebirr");
            } else {
                // Handle successful response

                return response.data; // Return the response data
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Unauthorized! Please reload again from telebirr");
            throw error; // Rethrow the error to propagate it
        }
    }

    const handleDownloadClick = async () => {
        setIsLoading(true);
        // Get the form data from the user input
        // const formData = {
        //   name: 'John Doe',
        //   email: 'john.doe@example.com',
        //   // Add more form fields as needed
        // };

        // get request response here

        const filledPdfBytes = await fetchPDF();

        // Create a blob from the filled PDF
        const blob = new Blob([filledPdfBytes], { type: "application/pdf" });

        // Create a download link
        const url = URL.createObjectURL(blob);

        // Programmatically trigger the download
        const link = document.createElement("a");
        link.href = url;
        link.download = "filled_form.pdf";
        link.click();

        // Clean up the URL object
        URL.revokeObjectURL(url);
        alert(
            "Your pdf is encrypted. The passowrd is your first name in English and year of birth in EC. Example: Abebe1980"
        );
        setIsLoading(false);
    };

    return (
        <>
            <div className='w-full px-10 mb-6'>
                <div className='flex bg-MetallicBlue font-semibold text-white rounded-xl mx-10'>
                    <img
                        src={infoIcon}
                        className='h-5 pt-1 pl-4 pr-2'
                        alt='fireSpot'
                    />
                    <p className='font-bold'>ID card</p>
                </div>
                <div className='mt-5 relative font-b'>
                    <div className='border border-MetallicBlue rounded-lg p-4'>
                        <img
                            className='mb-10'
                            src={`data:image/png;base64,${front}`}
                        />
                        <img
                            className='mb-10'
                            src={`data:image/png;base64,${back}`}
                        />
                        <button
                            onClick={handleDownloadClick}
                            className='absolute mt-2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 px-3 py-2 rounded-md bg-MetallicBlue text-white font-normal  text-xl hover:bg-opacity-75'
                        >
                            {isLoading ? (
                                <div className='flex justify-center items-center'>
                                    <div className='w-8 h-8 border-2 border-t-[transparent] border-white rounded-full animate-spin'></div>
                                </div>
                            ) : (
                                "Download PDF"
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};
export default Cards;
