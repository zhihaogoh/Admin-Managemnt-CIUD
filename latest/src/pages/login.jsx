import { Card } from "antd";
import FormGroup from "../components/form_group/form_group";
import ButtonSubmit from "../components/button_group/button_submit";
import { UserOutlined } from "@ant-design/icons";

export default function Login() {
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
                    <FormGroup
                        formCol1={[
                            {
                                label: "Staff id",
                                name: "staff_id",
                                input: true
                            },
                            {
                                label: "Password",
                                name: "password",
                                password: true
                            },

                        ]}
                    />
                    <ButtonSubmit
                        classLogin="login"
                        button={[
                            {
                                name: "login",
                                icon: UserOutlined
                            }
                        ]}
                    />
                </Card>
            </div>
        </>
    )
}