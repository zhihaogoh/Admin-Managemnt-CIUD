import { CloseCircleFilled, SaveFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import ButtonSubmit from "../components/button_group/button_submit";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import FormGroup from "../components/form_group/form_group";
import { Alert, Form } from "antd";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { getAdminId, updateAdmin } from "../auth/auth";

export default function UpdateAdminForm() {
    const { Admin_id } = useParams();
    const [form] = Form.useForm();
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchAdmin = async () => {
            try {
                const response = await getAdminId(Admin_id);
                form.setFieldsValue({
                    first_name: response.first_name,
                    last_name: response.last_name,
                    email: response.email,
                    phone_number: response.phone_number,
                    status: response.status == null ? undefined : String(response.status),
                    admin_role: response.admin_role,
                });
            } catch (error) {
                console.error("Error fetching admin:", error);
            }
        }
        fetchAdmin();
    }, [Admin_id, form]);


    const handleSubmit = async ({ status, admin_role }) => {
        if (submitting) return;
        setSubmitting(true);
        setError("");
        try {
            await updateAdmin({ admin_id: Admin_id, status, admin_role });
            navigate("/admin", { replace: true });
        } catch (error) {
            setError(error.message || "Unable to update your profile. Please try again.");
        } finally {
            setSubmitting(false);
        }

    }
    return (
        <>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" }, { name: "Admin list", path: "/admin" }, { name: "Update admin" }]} />
            <Title title={"Update admin"} />
            <Subtitle
                status={false}
                detail={
                    "Update administrator account details and assign workspace access."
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
                            disabled: true,
                            input: true
                        },
                        {
                            label: "Last name",
                            name: "last_name",
                            rules: [{ required: true, whitespace: true, message: "Please enter your last name" }],
                            disabled: true,
                            input: true
                        },
                        {
                            label: "Phone number",
                            name: "phone_number",
                            rules: [{ required: true, whitespace: true, message: "Please enter your phone number" }],
                            disabled: true,
                            input: true
                        },
                        {
                            label: "email",
                            name: "email",
                            rules: [
                                { required: true, message: "Please enter your email" },
                                { type: "email", message: "Please enter a valid email" },
                            ],
                            disabled: true,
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
                                { label: "Please select your status", value: "default", disabled: "disabled" },
                                { label: "Active", value: "0" },
                                { label: "Deactive", value: "1" },
                            ]
                        },
                    ]}

                />
                <ButtonSubmit
                    button={[
                        {
                            onClick: () => {
                                navigate("/admin", { replace: true });
                            },
                            type: "button",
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
