import messobAsset1 from "../../../assets/mesobAssets/mesobCarousel/CBE.png";
import messobAsset2 from "../../../assets/mesobAssets/mesobCarousel/Doc Auth.png";
import messobAsset3 from "../../../assets/mesobAssets/mesobCarousel/EIC.png";
import messobAsset4 from "../../../assets/mesobAssets/mesobCarousel/Educ Asses.png";
import messobAsset5 from "../../../assets/mesobAssets/mesobCarousel/Ethiopost.png";
import messobAsset6 from "../../../assets/mesobAssets/mesobCarousel/ICS.png";
import messobAsset8 from "../../../assets/mesobAssets/mesobCarousel/Labor & Skills.png";
import messobAsset9 from "../../../assets/mesobAssets/mesobCarousel/MOTR.png";
import messobAsset10 from "../../../assets/mesobAssets/mesobCarousel/Ministry of foreign.png";
import messobAsset11 from "../../../assets/mesobAssets/mesobCarousel/Revenues.png";
import messobAsset12 from "../../../assets/mesobAssets/mesobCarousel/ethio_tel_logo_250.png";
import messobAsset0 from "../../../assets/mesobAssets/mesobCarousel/NID BW.png";

const MesobCarouscel = ({ direction = true }) => {
    const imagesConfig = [
        messobAsset0,
        messobAsset1,
        messobAsset2,
        messobAsset3,
        messobAsset4,
        messobAsset5,
        messobAsset6,
        messobAsset8,
        messobAsset9,
        messobAsset10,
        messobAsset11,
        messobAsset12,
    ];
    return (
        <div className='w-full relative inline-flex flex-nowrap overflow-hidden mx-auto bg-[#e8e8e8] py-5'>
            <ul
                className={`overflow-y-clip flex items-center justify-center z-10 md:justify-start [&_li]:mx-8 [&_img]:max-w-none ${
                    direction
                        ? "animate-infinite-scrollLeftL"
                        : "animate-infinite-scrollRightL"
                }`}
            >
                {imagesConfig.map((member, index) => (
                    <li className='flex w-[200px]' key={122 + index}>
                        <img
                            src={member}
                            loading='lazy'
                            className='object-contain h-[100px] md:h-[200px] w-[200px]'
                        />
                    </li>
                ))}
            </ul>
            <ul
                className={`overflow-y-clip flex items-center justify-center z-10 md:justify-start [&_li]:mx-8 [&_img]:max-w-none  ${
                    direction
                        ? "animate-infinite-scrollLeftL"
                        : "animate-infinite-scrollRightL"
                }`}
                aria-hidden='true'
            >
                {imagesConfig.map((member, index) => (
                    <li className='flex w-[200px]' key={122 + index}>
                        <img
                            src={member}
                            loading='lazy'
                            className='object-contain h-[100px] md:h-[200px] w-[200px]'
                        />
                    </li>
                ))}
            </ul>
        </div>
    );
};
export default MesobCarouscel;
