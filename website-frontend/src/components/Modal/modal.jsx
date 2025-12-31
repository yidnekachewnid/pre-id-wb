import { RemoveScroll } from "react-remove-scroll";
import ReactDom from "react-dom";

const Modal = ({ open, handleClose, children }) => {
    if (!open) return null;

    return ReactDom.createPortal(
        <div className='fixed top-0 left-0 right-0 h-screen bg-black/60 overflow-clip z-50 p-5'>
            <RemoveScroll className='flex justify-center h-full flex-col relative'>
                <div
                    className='cursor-pointer absolute top-0 w-full h-full z-30'
                    onClick={() => handleClose()}
                ></div>

                <div className='mx-auto w-full max-w-[1400px] z-40'>
                    {children}
                </div>
            </RemoveScroll>
        </div>,
        document.getElementById("portal")
    );
};

export default Modal;
