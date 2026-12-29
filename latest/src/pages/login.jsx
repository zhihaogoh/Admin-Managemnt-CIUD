import { Alert, Card, Form } from "antd";
import FormGroup from "../components/form_group/form_group";
import ButtonSubmit from "../components/button_group/button_submit";
import { UserOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router";
import { useState } from "react";
import { useAuth } from "../context/context";

export default function Login() {
    const navigate = useNavigate();
    const { loginUser } = useAuth();
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const handleSubmit = async ({ email, password }) => {
        if (submitting) return;
        setSubmitting(true);
        setError("");
        try {
            await loginUser({ email, password });
            navigate("/", { replace: true });
        } catch (error) {
            setError(error.message || "Unable to sign in. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };
    return (
        <>
            <div className="container my-5">
                <Card className="p-5">
                    <div className="login_title">
                        <h1>
                            Sign in to your account
                        </h1>
                        <span>Enter your credentials to manage inventory, fulfill customer orders, and access business intelligence.</span>
                    </div>
                    {error && <Alert type="error" message={error} showIcon />}
                    <Form onFinish={handleSubmit} disabled={submitting}>
                        <FormGroup
                            formCol1={[
                                {
                                    label: "Email",
                                    name: "email",
                                    rules: [
                                        { required: true, message: "Please enter your email" },
                                        { type: "email", message: "Please enter a valid email" }
                                    ],
                                    input: true,
                                },
                                {
                                    label: "Password",
                                    name: "password",
                                    rules: [{ required: true, whitespace: true, message: "Please enter your password" }],
                                    password: true,
                                },

                            ]}
                        />
                        <ButtonSubmit
                            classLogin="login"
                            button={[
                                {
                                    type: "submit",
                                    name: "login",
                                    icon: UserOutlined,
                                    loading: submitting,

                                }
                            ]}
                        />
                    </Form>
                </Card>
            </div>
        </>
    )
}
