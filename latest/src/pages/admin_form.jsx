import { CloseCircleFilled, SaveFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import ButtonSubmit from "../components/button_group/button_submit";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import FormGroup from "../components/form_group/form_group";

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
            <FormGroup
                title={"Security & Password"}

                formCol2={[
                    {
                        label: "First name",
                        name: "first_name",
                        input: true
                    },
                    {
                        label: "Last name",
                        name: "last_name",
                        input: true
                    },
                    {
                        label: "Phone number",
                        name: "phone_number",
                        input: true
                    },
                    {
                        label: "email",
                        name: "emial",
                        input: true
                    },
                    {
                        label: "Role",
                        name: "role",
                        select: true,
                        option: [
                            { label: "Admin", value: "Admin" },
                            { label: "Super admin", value: "Super admin" },
                            { label: "Admin Suppilier / Stock ", value: "Admin Suppilier / Stock" },
                        ]
                    },
                    {
                        label: "Status",
                        name: "status",
                        select: true,
                        option: [
                            { label: "Active", value: "active" },
                            { label: "deactive", value: "deactive" },
                        ]
                    },
                ]}
                formCol1={[
                    {
                        label: "Temporary Password",
                        name: "password",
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
                        name: "Save",
                        icon: SaveFilled,

                    },
                ]}
            />
        </>
    )
}