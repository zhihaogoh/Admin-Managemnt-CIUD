import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import FormGroup from "../components/form_group/form_group";
import ButtonSubmit from "../components/button_group/button_submit";
import { CloseCircleFilled, SaveFilled } from "@ant-design/icons";
import { Form } from "antd";

export default function ChangePassword() {
    return (
        <>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" }, { name: "Change password" }]} />
            <Title title={"Your change password"} />
            <Subtitle
                status={false}
                detail={
                    "Manage your personal administrator account details and contact information."
                }
            />
            <Form>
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
                            name: "confirm_password",
                            rules: [{ required: true, whitespace: true, message: "Please select your confrim password" }],
                            password: true
                        },
                        {
                            label: "Sign out of all other active sessions after changing password",
                            name: "status",
                            switch: true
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