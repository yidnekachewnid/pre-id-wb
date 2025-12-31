import { useTranslation } from "react-i18next";

const Hero = () => {
    const { t, i18n } = useTranslation();
    return (
        <div class='bg-training-hero bg-cover h-fit text-white bg-bottom'>
            <div class=' bg-news-gradient'>
                <div className='flex  md:justify-start md:px-0 px-8 md:mx-32 pt-[40%] md:pt-[8%] text-5xl md:text-5xl items-center pb-5'>
                    <h1
                        className={`${
                            i18n.language === "or" ? "text-3xl md:text-5xl" : ""
                        } b-0 ml-2 font`}
                    >
                        {t("training")}
                    </h1>
                </div>
                <p className='text-2xl md:text-xl md:px-0 px-8 md:mx-32 '>
                    This page serves as a comprehensive training manual for
                    newly recruited staff, ToT trainers, Officers, supervisors ,
                    partners and stakeholders of the Ethiopian National ID
                    program. It provides essential video tutorials and resources
                    covering key operational areas. Topics include the proper
                    operation of enrollment kits, individual registration
                    procedures, equipment maintenance, adherence to established
                    protocols, practical registration exercises, cybersecurity
                    guidelines, professional customer service, exception
                    management, and verification and authentication processes.
                </p>
                <p className='pb-5 md:pb-8 text-2xl md:text-xl md:px-0 px-8 md:mx-32 '>
                    This page is designed to provide the necessary information
                    for effective participation in the National ID’s initiative.
                </p>
            </div>
        </div>
    );
};

export default Hero;
