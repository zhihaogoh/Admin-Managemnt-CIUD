import { SaveFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import FormGroup from "../components/form_group/form_group";
import { useEffect, useState } from "react";
import { getProfile } from "../auth/auth";
import { Alert, Form } from "antd";

export default function Profile() {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    useEffect(() => {
        let active = true;
        const loadProfile = async () => {
            try {
                const result = await getProfile();
                if (!active) return;
                form.setFieldsValue({
                    first_name: result.first_name ?? "",
                    last_name: result.last_name ?? "",
                    email: result.email ?? "",
                    phone_number: result.phone_number ?? "",
                });
            } catch (error) {
                if (active) setError(error.message);
            } finally {
                if (active) setLoading(false);
            }
        };
        loadProfile();
        return () => { active = false; };
    }, [form])
    const handleSubmit = async () => {
        if (submitting) return;
        setSubmitting(true);
        setError("");

    }
    
    return (
        <>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" }, { name: "Profile" }]} />
            <Title title={"Your Profile"} />
            <Form form={form} onFinish={handleSubmit} disabled={loading || submitting} >
                <Subtitle
                    status={true}
                    detail={
                        "Manage your personal administrator account details and contact information."
                    }
                    button={[
                        {
                            type: "submit",
                            name: "Save profile",
                            icon: SaveFilled,
                            loading: submitting
                        },
                    ]}
                />
                {error && <Alert type="error" message={error} showIcon />}
                <FormGroup
                    title={"Personal information"}
                    subtitle={"Update your primary contact details used for system alerts and audit logs."}
                    formCol2={[
                        {
                            label: "First Name",
                            name: "first_name",
                            rules: [
                                { required: true, message: "Please enter your first name" },
                            ],
                            input: true
                        },
                        {
                            label: "Last Name",
                            name: "last_name",
                            rules: [
                                { required: true, message: "Please enter your last name" },
                            ],
                            input: true
                        },
                        {
                            label: "Email",
                            name: "email",
                            rules: [
                                { required: true, message: "Please enter your email" },
                                { type: "email", message: "Please enter a valid email" }
                            ],
                            input: true
                        },
                        {
                            label: "Phone number",
                            name: "phone_number",
                            rules: [
                                { required: true, message: "Please enter your phone number" },
                            ],
                            input: true
                        },

                    ]}
                />
            </Form>
        </>
    )
}
