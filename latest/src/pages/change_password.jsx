import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import FormGroup from "../components/form_group/form_group";
import ButtonSubmit from "../components/button_group/button_submit";
import { CloseCircleFilled, SaveFilled } from "@ant-design/icons";
import { Alert, Form } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router";
import { changePassword } from "../auth/auth";

export default function ChangePassword() {
    const [form] = Form.useForm()
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();
    const handleSubmit = async ({ current_password, new_password, new_password_confirmation }) => {
        if (submitting) return;
        setSubmitting(true);
        setError("");
        try {
            await changePassword({ current_password, new_password, new_password_confirmation });
            navigate("/", { replace: true });
        } catch (error) {
            setError(error.message || "Unable to update your profile. Please try again.");
        } finally {
            setSubmitting(false);
        }

    }
    return (
        <>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" }, { name: "Change password" }]} />
            <Title title={"Your change password"} />
            <Form form={form} onFinish={handleSubmit} disabled={submitting} >
                <Subtitle
                    status={false}
                    detail={
                        "Manage your personal administrator account details and contact information."
                    }
                />
                {error && <Alert type="error" message={error} showIcon />}

                <FormGroup
                    title={"Security & Password"}
                    formCol1={[
                        {
                            label: "Current Password",
                            name: "current_password",
                            rules: [{ required: true, whitespace: true, message: "Please select your current password" }],
                            password: true
                        },
                        {
                            label: "New Password",
                            name: "new_password",
                            rules: [{ required: true, whitespace: true, message: "Please select your new password" }],
                            password: true
                        },
                        {
                            label: "Confirm New Password",
                            name: "new_password_confirmation",
                            rules: [{ required: true, whitespace: true, message: "Please select your confrim password" }],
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
                            loading: submitting
                        },
                    ]}
                />
            </Form>
        </>
    )
}