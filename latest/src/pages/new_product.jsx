import { DisconnectOutlined, SaveFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";

export default function NewProduct() {
    return (
        <>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" },
            { name: "Product & Inventory", path: "/product" },
            { name: "New Product & Stock Entry" },

            ]} />
            <Title title={"New Product & Stock Entry"} />
            <Subtitle
                detail={
                    "Create catalog items, configure SKU variants, set warehouse inventory allocation, and define pricing rules."
                }
                button={[
                    {
                        name: "Discard",
                        icon: DisconnectOutlined,
                    },
                    {
                        type: "submit",
                        name: "Publish product",
                        icon: SaveFilled,
                    },
                ]}
            />
        </>
    );
}