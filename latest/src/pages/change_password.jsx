import { SaveFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";

export default function ChangePassword(){
    return(
        <>
                    <BreadCrumb items={[{ name: "Dashboard", path: "/" }, { name: "Change password" }]} />
                    <Title title={"Your change password"} />
                    <Subtitle
                        status={true}
                        detail={
                            "Manage your personal administrator account details and contact information."
                        }
                        button={[
                            {
                                name: "Save password",
                                icon: SaveFilled,
                            },
                        ]}
                    />
        </>
    )
}