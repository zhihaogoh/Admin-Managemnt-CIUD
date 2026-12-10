import { SaveFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import FormGroup from "../components/form_group/form_group";

export default function Profile() {
    return (
        <>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" }, { name: "Profile" }]} />
            <Title title={"Your Profile"} />
            <Subtitle
                status={true}
                detail={
                    "Manage your personal administrator account details and contact information."
                }
                button={[
                    {
                        name: "Save profile",
                        icon: SaveFilled,
                    },
                ]}
            />
              <FormGroup
                title={"Personal information"}
                subtitle={"Update your primary contact details used for system alerts and audit logs."}
                formCol1 ={[
                    {
                        label: "Name",
                        name: "name",
                        input: true
                    }
                ]}
                formCol2={[
                    {
                        label: "Email",
                        name: "email",
                        input: true
                    },
                    {
                        label: "Phone number",
                        name: "phone_number",
                        input: true
                    },
                   
                ]}
            />
        </>
    )
}