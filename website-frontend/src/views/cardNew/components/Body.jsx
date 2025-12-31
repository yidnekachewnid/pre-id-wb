import { useState } from "react";
import logo from "../../../assets/logo_only.png";

const Body = () => {
    const verifyFieldRef = [0, 1, 2, 3, 4, 5];
    const [identification, setIdentification] = useState("");
    const [verifyOtp, setVerifyOtp] = useState([]);
    const [checkOtp, setCheckOtp] = useState(false);
    const [otpVerified, setOtpVerified] = useState(false);
    const [successFullyOrdered, setSuccessFullyOrdered] = useState(false);
    const [orderError, setOrderError] = useState(false);
    const handleSubmit = (e) => {
        e.preventDefault();
        setCheckOtp(true);
    };
    const handleOtpInput = (numInp, index) => {
        const newArray = [...verifyOtp];
        newArray[index] = numInp;
        setVerifyOtp(newArray);
    };
    const handleOtpVerify = (e) => {
        e.preventDefault();
        console.log(verifyOtp.join(""));
        setOtpVerified(true);
    };
    const handleOrder = (e) => {
        e.preventDefault();
    };
    const config = {
        picture: "https://source.unsplash.com/500x500?face",
        fullName: "abeba abeba",
        address: "",
        amount: "",
        fcn: "1231231212312312",
    };
    const [acceptedTerm, setAcceptedTerms] = useState(false);
    return (
        <div className='flex flex-col items-center justify-center min-h-[100vh] px-5'>
            {!checkOtp && (
                <form
                    onSubmit={handleSubmit}
                    className='w-full max-w-[500px] flex flex-col gap-5 items-center py-32 px-5 shadow-lg'
                >
                    <div class='flex justify-center items-center'>
                        <img
                            src={logo}
                            alt='National Id logo'
                            className='object-cover max-w-[100px]'
                        />
                    </div>
                    <div className='flex flex-col gap-2 w-full'>
                        <label className='w-full font-semibold'>
                            Enter FCN/UN:
                        </label>
                        <input
                            type='text'
                            className='w-full px-2 border-2 border-black outline-none py-0.5'
                            onChange={(e) => setIdentification(e.target.value)}
                            maxLength='16'
                        />
                    </div>
                    <button
                        type='submit'
                        disabled={
                            identification.length != 16 &&
                            identification.length != 12
                        }
                        className={`text-lg font-bold py-0.5 px-4 border-2  shadow-lg rounded-md ${
                            !(
                                identification.length != 16 &&
                                identification.length != 12
                            )
                                ? "border-black"
                                : "border-[gray] text-[gray]"
                        }`}
                    >
                        Send otp
                    </button>
                </form>
            )}
            {checkOtp && !otpVerified && (
                <div className='space-y-2 w-full max-w-[500px] mx-auto'>
                    <form
                        onSubmit={handleOtpVerify}
                        className='w-full max-w-[500px] flex flex-col gap-5 items-center py-32 px-5 shadow-lg'
                    >
                        <div class='flex justify-center items-center'>
                            <img
                                src={logo}
                                alt='National Id logo'
                                className='object-cover max-w-[100px]'
                            />
                        </div>
                        <div className='flex gap-2 justify-center' w-full>
                            {verifyFieldRef.map((item, index) => (
                                <input
                                    key={item}
                                    onChange={(e) =>
                                        handleOtpInput(e.target.value, index)
                                    }
                                    className='p-2 border-2 border-black outline-none w-[35px] h-[35px] text-center rounded-md'
                                    maxLength='1'
                                    required
                                />
                            ))}
                        </div>
                        <button
                            type='submit'
                            className='text-lg font-bold py-0.5 px-4 border-2 border-black shadow-lg rounded-md'
                        >
                            Verify
                        </button>
                    </form>
                    <div className='w-full flex justify-center gap-1'>
                        <p>didnt recieve otp? </p>
                        <button className='text-[red] font-semibold'>
                            resend otp
                        </button>
                    </div>
                </div>
            )}
            {otpVerified && (
                <div className='space-y-2 w-full max-w-[500px] mx-auto'>
                    <div className='w-full max-w-[500px] flex flex-col gap-5 items-center pt-16 pb-32 px-5 shadow-lg'>
                        <div class='flex justify-center items-center'>
                            <img
                                src={logo}
                                alt='National Id logo'
                                className='object-cover max-w-[100px]'
                            />
                        </div>
                        <div className='flex rounded-full overflow-clip self-start w-[100px] h-[100px]'>
                            <img
                                src={config.picture}
                                className='object-scale-down rounded-full'
                            />
                        </div>
                        <div className='w-full'>
                            <p>{config.fullName}</p>
                            <p>{config.fcn}</p>
                        </div>
                        <form
                            onSubmit={handleOrder}
                            className='flex flex-col items-center space-y-3 w-full'
                        >
                            <div className='flex gap-1 w-full'>
                                <input
                                    type='checkbox'
                                    name='terms'
                                    className='outline-none mt-0.5'
                                    onChange={(e) =>
                                        setAcceptedTerms(e.target.checked)
                                    }
                                />
                                <label name='terms'>terms and conditions</label>
                            </div>
                            <button
                                type='submit'
                                disabled={!acceptedTerm}
                                className={`py-0.5 px-5 w-fit border-2 font-semibold shadow-lg rounded-lg ${
                                    acceptedTerm
                                        ? "border-black"
                                        : "border-[gray] text-[gray]"
                                }`}
                            >
                                Order
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Body;
