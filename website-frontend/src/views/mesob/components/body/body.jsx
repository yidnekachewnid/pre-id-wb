import mesoblogo from "../../../../assets/mesobAssets/mesoblogo.png";
import check from "../../../../assets/features/check.png";
import db from "../../../../assets/features/db.png";
import doc from "../../../../assets/features/doc.png";
import laptop from "../../../../assets/features/laptop.png";
import messobAsset1 from "../../../../assets/mesobAssets/Screenshot (1) 1.png";
import messobAsset2 from "../../../../assets/mesobAssets/Screenshot (10) 1.png";
import messobAsset4 from "../../../../assets/mesobAssets/Screenshot (6) 1.png";
import messobAsset5 from "../../../../assets/mesobAssets/Screenshot (7) 1.png";
import messobAsset6 from "../../../../assets/mesobAssets/image 3.png";
import flagg from "../../../../assets/features/flag.png";
import abiymesob from "../../../../assets/mesobAssets/abiymesob.jpg";
import mesoblobby from "../../../../assets/mesobAssets/mesoblobby.jpg";
import mesobbuilding from "../../../../assets/mesobAssets/mesobbuilding.jpg";
import MesobCarouscel from "../carouscel";

const Body = () => {
    const scrollableAssets = [
        mesobbuilding,
        messobAsset1,
        abiymesob,
        messobAsset4,
        messobAsset5,
        mesoblobby,
    ];
    const featuresContent = [
        {
            logo: check,
            text: "One-stop access to 41 priority services",
        },
        {
            logo: laptop,
            text: "Fully digitalized service processes",
        },
        {
            logo: flagg,
            text: "Designed for Ethiopia, based on proven global models",
        },
        {
            logo: doc,
            text: "Real-time data integration between agencies",
        },
        {
            logo: db,
            text: "Single physical service center for citizen convenience",
        },
    ];

    return (
        <div className='flex flex-col pt-20 lg:pt-[121px] pb-20 gap-10'>
            <div className='space-y-5 lg:space-y-0 lg:flex gap-[84px] px-10 lg:px-28 pb-[60px]'>
                <div className='flex justify-center items-start mx-auto w-[300px] lg:max-w-[500px] md:min-w-[400px] md:max-w-[400px] aspect-square'>
                    <img src={mesoblogo} className='object-contain w-full' />
                </div>

                <div className='text-justify text-[18px]'>
                    <p className='text-MetallicBlue text-[80px] lg:text-[152px] lg:leading-none lg:-mt-8 font-extrabold -ml-1'>
                        MESOB
                    </p>
                    <p className='mb-[36px] font-[500] text-2xl'>
                        (Modern Ethiopian Service for Organised Benefits)
                    </p>
                    <div className='space-y-5 text-xl'>
                        <p>
                            MESOB is a modern One-Stop Shop platform designed to
                            simplify how citizens access essential government
                            services. By bringing services from multiple federal
                            agencies together under one digitalized and physical
                            center, MESOB ensures faster, more convenient, and
                            reliable public service delivery.
                        </p>
                        <p>
                            In its pilot phase, MESOB integrates 12 key federal
                            institutions, offering 41 essential services ranging
                            from passport renewals, ID issuance, and work
                            permits to tax registration, investment services,
                            and telecom solutions all in one place.
                        </p>

                        <p>
                            {" "}
                            MESOB uses a seamless digital integration system,
                            powered by MESOB Bridge API Gateway, to connect
                            services and systems across participating agencies.
                            This technology ensures real-time data sharing,
                            efficient processes, and coordinated service
                            delivery reducing paperwork, minimizing waiting
                            times, and eliminating the need for multiple office
                            visits. Inspired by international best practices but
                            tailored for Ethiopia, MESOB respects local values
                            while modernizing public service provision. This
                            pilot initiative is envisioned to serve as a model
                            for nationwide expansion, making government services
                            efficient, digital, and dignified.
                        </p>
                    </div>
                </div>
            </div>
            <div className='flex flex-col'>
                <p className='font-[500] text-[46px] px-10 lg:mx-28 text-center border-b border-b-black pb-[25px]'>
                    Participating Institutions
                </p>
                <div className='w-full md:h-auto md:aspect-[4.91] overflow-hidden flex flex-col justify-center grayscale'>
                    {/* <img
                        src={frame4}
                        className='object-contain w-full grayscale'
                    /> */}
                    <MesobCarouscel direction={false} />
                    <MesobCarouscel />
                </div>
            </div>{" "}
            <div className='flex flex-col gap-[40px] ld:gap-[64px] px-10 lg:px-28  pt-[74px]'>
                <p className='text-[46px] font-[500] text-center'>
                    Key Features
                </p>
                <div className='rounded-[26px] bg-MetallicBlue px-5 md:px-10 lg:px-[70px] py-[32px] grid lg:grid-cols-2 gap-5 lg:gap-[37px] max-w-[1317px] mx-auto'>
                    {featuresContent.map((item) => (
                        <div
                            className='flex gap-5 lg:gap-10'
                            key={featuresContent.text}
                        >
                            <img
                                src={item.logo}
                                className='w-[35px] lg:w-[78px] lg:h-[59px]'
                            />
                            <p className='text-green text-xl w-full'>
                                {item.text}
                            </p>
                        </div>
                    ))}
                </div>
                <div className='w-full max-w-[382px] mx-auto h-[1px] border-black border-0 bg-black'></div>
            </div>
            <div className='space-y-[42px]'>
                <p className='text-[46px] font-bold mx-auto max-w-[1354px] text-center px-5'>
                    MESOB brings government services closer to the people —
                    simple, connected, and modern.
                </p>{" "}
                <div className='min-h-fit lg:grid lg:grid-cols-2 space-y-[24px] lg:space-y-0 gap-[24px]'>
                    <img
                        src={messobAsset6}
                        className='rounded-[18px] w-full aspect-[1.5011]'
                    />{" "}
                    <img
                        src={messobAsset2}
                        className='rounded-[18px] w-full aspect-[1.5011]'
                    />
                </div>
                <div className='w-full overflow-clip'>
                    <div className='w-full overflow-x-scroll scrollbar-hide flex gap-5 px-5'>
                        {scrollableAssets.map((assetItem) => (
                            <div
                                key={assetItem}
                                className='min-w-[300px] lg:min-w-[25vw] flex aspect-[1.5889] overflow-clip rounded-[18px]'
                            >
                                <img
                                    src={assetItem}
                                    className='object-cover w-full h-full'
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Body;
