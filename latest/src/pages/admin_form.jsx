import { CloseCircleFilled, SaveFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import ButtonSubmit from "../components/button_group/button_submit";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import FormGroup from "../components/form_group/form_group";
import { Form } from "antd";

export default function AdminForm() {
    return (
        <>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" }, { name: "Admin list", path: "admin" }, { name: "Add admin" }]} />
            <Title title={"Add admin"} />
            <Subtitle
                status={false}
                detail={
                    "Create a new administrator account and assign workspace access."
                }
            />
            <Form>
                <FormGroup
                    title={"Security & Password"}

                    formCol2={[
                        {
                            label: "First name",
                            name: "first_name",
                            rules: [{ required: true, whitespace: true, message: "Please enter your first name" }],
                            input: true
                        },
                        {
                            label: "Last name",
                            name: "last_name",
                            rules: [{ required: true, whitespace: true, message: "Please enter your last name" }],
                            input: true
                        },
                        {
                            label: "Phone number",
                            name: "phone_number",
                            rules: [{ required: true, whitespace: true, message: "Please enter your phone number" }],

                            input: true
                        },
                        {
                            label: "email",
                            name: "emial",
                            rules: [{ required: true, whitespace: true, message: "Please enter your email" }],
                            input: true
                        },
                        {
                            label: "Role",
                            name: "role",
                            select: true,
                            rules: [{ required: true, whitespace: true, message: "Please select your role" }],
                            option: [
                                { label: "Please select your role", value: "default", disabled: "disabled" },
                                { label: "Admin", value: "Admin" },
                                { label: "Super admin", value: "Super admin" },
                                { label: "Admin Suppilier / Stock ", value: "Admin Suppilier / Stock" },
                            ]
                        },
                        {
                            label: "Status",
                            name: "status",
                            rules: [{ required: true, whitespace: true, message: "Please select your status" }],
                            select: true,
                            option: [
                                { label: "Please select your status", value: "default", disabled: "disabled" },
                                { label: "Active", value: "active" },
                                { label: "deactive", value: "deactive" },
                            ]
                        },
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