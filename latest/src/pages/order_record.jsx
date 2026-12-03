import { DownloadOutlined, RedoOutlined } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";

export default function OrderRecord() {
    return (
        <>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" },
            { name: "Order Record" },
            ]} />
            <Title title={"Order Record"} />
            <Subtitle
                detail={
                    "Real-time telemetry, core business metrics, fulfillment health, and recent warehouse activities."
                }
                datePicker={true}
                button={[
                    {
                        name: "Refresh",
                        icon: RedoOutlined,
                    },
                    {
                        name: "Export",
                        icon: DownloadOutlined,
                    },
                ]}
            />
        </>
    );
}