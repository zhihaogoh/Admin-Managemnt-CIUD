import { CloseCircleFilled, InfoCircleFilled, SaveFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import FormGroup from "../components/form_group/form_group";
import { FaMapLocationDot } from "react-icons/fa6";
import ButtonSubmit from "../components/button_group/button_submit";
import { Form } from "antd";
export default function AddUser() {
    return (
        <>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" }, { name: "Customer", path: "/customer" }, { name: "Add User" }]} />
            <Title title={"Add User"} />
            <Subtitle
                status={false}
                detail={
                    "Configure personal identification, billing tier, contact addresses, credit limits, and system access permissions."
                }
            />
            <Form>
                <FormGroup
                    icon={<InfoCircleFilled />}
                    title={"Addresses & Logistics Routing"}
                    subtitle={"Default fulfillment points and billing dispatch destinations"}
                    formCol2={[
                        {
                            label: "First Name",
                            name: "firstName",
                            rules: [{ required: true, whitespace: true, message: "Please enter your first name" }],
                            input: true
                        },
                        {
                            label: "Last Name",
                            name: "lastName",
                            rules: [{ required: true, whitespace: true, message: "Please enter your last name" }],
                            input: true
                        },
                        {
                            label: "Email",
                            name: "email",
                            rules: [{ required: true, whitespace: true, message: "Please enter your email" }],
                            input: true
                        },
                        {
                            label: "Phone Number",
                            name: "phoneNumber",
                            rules: [{ required: true, whitespace: true, message: "Please enter your phone number" }],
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
                            rules: [{ required: true, whitespace: true, message: "Please select your gender" }],
                            option: [
                                { label: "Please select your gender", value: "default", disabled: "disabled" },
                                { label: "Male", value: "male" },
                                { label: "Female", value: "female" },
                                { label: "Other", value: "other" },
                            ]
                        },
                        {
                            label: "date of birth",
                            name: "date_of_birth",
                            rules: [{ required: true, whitespace: true, message: "Please enter your date of birth" }],
                            input: true
                        }
                    ]}
                    formCol1={[
                        {
                            label: "Temporary Password",
                            name: "password",
                            rules: [{ required: true, whitespace: true, message: "Please select your temporaty password" }],
                            password: true
                        },
                    ]}
                />
                <FormGroup

                    icon={<FaMapLocationDot />}
                    title={"Add User Address"}
                    subtitle={"Configure personal identification, billing tier, contact addresses, credit limits, and system access permissions."}
                    formCol2={[
                        {
                            label: "Address 1",
                            name: "address1",
                            rules: [{ required: true, whitespace: true, message: "Please enter your address 1" }],
                            input: true
                        },
                        {
                            label: "Address 2",
                            name: "address2",
                            rules: [{ required: true, whitespace: true, message: "Please enter your address 2" }],
                            input: true
                        },
                        {
                            label: "City",
                            name: "city",
                            rules: [{ required: true, whitespace: true, message: "Please enter your city" }],
                            input: true
                        },
                        {
                            label: "State",
                            name: "state",
                            rules: [{ required: true, whitespace: true, message: "Please enter your state" }],
                            input: true
                        },
                        {
                            label: "Post Code",
                            name: "postCode",
                            rules: [{ required: true, whitespace: true, message: "Please enter your postcode" }],
                            input: true
                        },
                        {
                            label: "Country",
                            name: "country",
                            rules: [{ required: true, whitespace: true, message: "Please enter your country" }],
                            input: true
                        },
                        {
                            label: "Recipient name",
                            name: "recipient_name",
                            rules: [{ required: true, whitespace: true, message: "Please enter your recipient name" }],
                            input: true
                        },
                        {
                            label: "Recipient phone number",
                            name: "recipient_phone_number",
                            rules: [{ required: true, whitespace: true, message: "Please enter your recipient phone number" }],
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
                <ButtonSubmit
                    button={[
                        {
                            name: "Close",
                            icon: CloseCircleFilled
                        },
                        {
                            type: "submit",
                            name: "Save",
                            icon: SaveFilled,
                        },
                    ]}
                />
            </Form>
        </>
    )
}