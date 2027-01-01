import { CloseCircleFilled, SaveFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import ButtonSubmit from "../components/button_group/button_submit";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import FormGroup from "../components/form_group/form_group";
import { Alert, Form } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router";
import { handleRegisterAdmin } from "../auth/auth";

export default function AdminForm() {
    const [form] = Form.useForm();
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();



    const handleSubmit = async ({ first_name, last_name, email, phone_number, password, status, admin_role }) => {
        if (submitting) return;
        setSubmitting(true);
        setError("");
        try {
            await handleRegisterAdmin({ first_name, last_name, email, phone_number, password, status, admin_role });
            navigate("/admin", { replace: true });
        } catch (error) {
            setError(error.message || "Unable to update your profile. Please try again.");
        } finally {
            setSubmitting(false);
        }

    }
    return (
        <>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" }, { name: "Admin list", path: "/admin" }, { name: "Add admin" }]} />
            <Title title={"Add admin"} />
            <Subtitle
                status={false}
                detail={
                    "Create a new administrator account and assign workspace access."
                }
            />
            <Form form={form} onFinish={handleSubmit} disabled={submitting}>
                {error && <Alert type="error" message={error} showIcon />}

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
                            name: "email",
                            rules: [
                                { required: true, message: "Please enter your email" },
                                { type: "email", message: "Please enter a valid email" },
                            ],

                            input: true
                        },
                        {
                            label: "Role",
                            name: "admin_role",
                            select: true,
                            rules: [
                                { required: true, message: "Please select your role" },
                                { type: "enum", enum: ["admin", "super_admin", "stock"], message: "Please select a valid role" },
                            ],
                            option: [
                                { label: "Please select your role", value: "default", disabled: "disabled" },
                                { label: "Admin", value: "admin" },
                                { label: "Super admin", value: "super_admin" },
                                { label: "Admin Suppilier / Stock ", value: "stock" },
                            ]
                        },
                        {
                            label: "Status",
                            name: "status",
                            rules: [{ required: true, whitespace: true, message: "Please select your status" }],
                            select: true,
                            option: [
                                { label: "Please select your status", value: "default" , disabled: "disabled" },
                                { label: "Active", value: "0" },
                                { label: "deactive", value: "1" },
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
