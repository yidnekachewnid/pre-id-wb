import { useState } from "react";
import Modal from "../../../../components/Modal/modal";
import data from "./centersData.json";
import TableRenderer from "./tableRenderer";
import updateData from "./updateCenters.json";
import TableComponent from "./table";
import { columns } from "./tableHead";
const Body = () => {
    const [open, setOpen] = useState(true);
    const handleClose = () => {
        setOpen(false);
    };
    const modalData = [
        {
            updateRequested: "First Name",
            requiredDoc: "Court decision that shows first name change",
            remark: " The court decision shall have a circle stamp and the court name shall be specified. The officer shall scrutinize the name on the update portal as encoded during Fayda registration or subsequent updates performed against the name on the court decision. This applies both for the former and the changed names.",
        },
        {
            updateRequested:
                "Minor name update (this a subjective decision to be guided by NIDP) ",
            requiredDoc:
                "Resident ID, Passport, Driving, License \nYellow Card",
            remark: "",
        },
        {
            updateRequested: "Middle Name & Last Name Change",
            requiredDoc: "Paternity or adoption decision from court",
            remark: "The court decision shall have a circle stamp and the court name shall be specified. The officer shall scrutinize the name on the update portal/client as encoded during Fayda registration or subsequent updates performed against the name on the court decision. This applies both for the former and the changed names",
        },
        {
            updateRequested: "Date of Birth",
            requiredDoc:
                "Birth Certificate Resident ID Passport Pension ID Court Decision Driving License",
            remark: "If any of these documents show only the year and not the date and the month, the declared date and month shall be recorded on the update platform. ",
        },
        {
            updateRequested: "Address",
            requiredDoc:
                "Resident ID Court decision School ID  Employment ID  Letter from the local authority or any government entity Driving License",
            remark: "",
        },
        {
            updateRequested: "Nationality from Foreign to Ethiopian ",
            requiredDoc:
                "Decision Letter from Immigration and Citizenship Service",
            remark: "Kebele ID or Passport alone or any other document shall not be accepted",
        },
        {
            updateRequested: "Nationality from Ethiopian to Foreigner",
            requiredDoc:
                "Foreign Passport and (Work Permit or Residence Permit)",
            remark: "",
        },
        {
            updateRequested: "Phone number and email address",
            requiredDoc: "No document required",
            remark: "OTP will be sent to the new phone to complete the update application.",
        },
    ];
    return (
        <div className='p-4' id='section1'>
            <Modal open={open} handleClose={handleClose}>
                <div className='bg-black/40 max-h-[550px] md:max-h-[600px] lg:max-h-[750px] rounded-md p-5 overflow-y-scroll py-5 relative text-white'>
                    <div className='flex items-center justify-end pb-5 w-full'>
                        <button
                            onClick={handleClose}
                            className='text-white rounded-full border-white border ring-1 w-[30px] h-[30px] text-center flex items-center justify-center'
                        >
                            <p
                                style={{
                                    lineHeight: 0,
                                }}
                            >
                                x
                            </p>
                        </button>{" "}
                    </div>
                    <TableComponent columns={columns} data={modalData} />
                    <div className='font-semibold space-y-3 py-10'>
                        <p>
                            All of the documents shall be valid and shall not be
                            expired documents. NIDP may update the document list
                            above from time to time.{" "}
                        </p>
                        <p>
                            All court decisions in languages other than Amharic
                            shall be translated to Amharic by a licensed
                            translation office.
                        </p>
                        <p>
                            {" "}
                            The translated version shall have the stamp of the
                            translation agency.
                        </p>
                        <p>
                            NIDP may launch a platform to update minor name
                            corrections.
                        </p>
                        <p>
                            All documents shall be original documents. No copy
                            shall be accepted for any process.
                        </p>{" "}
                        <p>
                            POI and other documents shall clearly show a clear
                            picture of the holder/bearer, the name and seal of
                            the issuing institute, has no damage/wear or tear
                            that conceals/obscures the information on the POI
                            document.
                        </p>
                    </div>
                </div>
            </Modal>
            <TableRenderer
                data={updateData}
                title='Select an Update Center'
                type='Update Centers'
                tableCellTitle='Addis Ababa'
            />

            <TableRenderer
                data={data}
                title='Select a Service Center'
                type='Service Centers'
            />
        </div>
    );
};

export default Body;
