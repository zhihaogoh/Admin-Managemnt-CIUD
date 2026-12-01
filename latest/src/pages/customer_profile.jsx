import { DisconnectOutlined, SaveFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";

export default function CustomerProfile() {
    return (
        <>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" }]} />
            <Title title={"Customer Profile & Account Setup"} />
            <Subtitle
                detail={
                    "Configure personal identification, billing tier, contact addresses, credit limits, and system access permissions."
                }
                button={[
                    {
                        name: "Discard",
                        icon: DisconnectOutlined,
                    },
                    {
                        name: "Save & Create customer",
                        icon: SaveFilled,
                    },
                ]}
            />
        </>
    )
}