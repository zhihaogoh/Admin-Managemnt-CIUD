import { DisconnectOutlined, InfoCircleFilled, SaveFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import FormGroup from "../components/form_group/form_group";
import { FaMapLocationDot } from "react-icons/fa6";
export default function CustomerProfile() {
    return (
        <>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" }, { name: "Customer", path: "/customer" }, { name: "Customer Profile" }]} />
            <Title title={"Customer Profile & Account Setup"} />
            <Subtitle
                detail={
                    "Configure personal identification, billing tier, contact addresses, credit limits, and system access permissions."
                }
                button={[
                    {
                        name: "Discard",
                        icon: DisconnectOutlined,
                    },
                    {
                        type: "submit",
                        name: "Save & Create customer",
                        icon: SaveFilled,
                    },
                ]}
            />
            <FormGroup
                icon={<InfoCircleFilled />}
                title={"Addresses & Logistics Routing"}
                subtitle={"Default fulfillment points and billing dispatch destinations"}
                formCol2={[
                    {
                        label: "First Name",
                        name: "firstName",
                        input: true
                    },
                    {
                        label: "Last Name",
                        name: "lastName",
                        input: true
                    },
                    {
                        label: "Email",
                        name: "email",
                        input: true
                    },
                    {
                        label: "Phone Number",
                        name: "phoneNumber",
                        input: true
                    },
                    {
                        label: "Company (Optional)",
                        name: "company",
                        input: true
                    },
                    {
                        label: "Tax Id (Optional)",
                        name: "taxId",
                        input: true
                    },
                    {
                        label: "Gender",
                        name: "gender",
                        select: true,
                        option: [
                            { label: "Male", value: "male" },
                            { label: "Female", value: "female" },
                            { label: "Other", value: "other" },
                        ]
                    },
                    {
                        label: "date of birth",
                        name: "date_of_birth",
                        input: true
                    }
                ]}
            />
            <FormGroup

                icon={<FaMapLocationDot />}
                title={"Customer Profile"}
                subtitle={"Configure personal identification, billing tier, contact addresses, credit limits, and system access permissions."}
                formCol2={[
                    {
                        label: "Address 1",
                        name: "address1",
                        input: true
                    },
                    {
                        label: "Address 2",
                        name: "address2",
                        input: true
                    },
                    {
                        label: "City",
                        name: "city",
                        input: true
                    },
                    {
                        label: "State",
                        name: "state",
                        input: true
                    },
                    {
                        label: "Zip Code",
                        name: "zipCode",
                        input: true
                    },
                    {
                        label: "Country",
                        name: "country",
                        input: true
                    },
                    {
                        label: "Recipient name",
                        name: "recipient_name",
                        input: true
                    },
                    {
                        label: "Recipient phone number",
                        name: "recipient_phone_number",
                        input: true
                    }
                ]}
                formCol1={[
                    {
                        label: "Remarks",
                        name: "remarks",
                        textarea: true
                    }
                ]}
            />
        </>
    )
}