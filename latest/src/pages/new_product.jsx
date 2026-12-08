import { DisconnectOutlined, SaveFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import FormGroup from "../components/form_group/form_group";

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
            <FormGroup
                title={"Step 1"}
                subtitle={"Product Information & Category Assignment"}
                formCol1={[
                    {
                        label: "Product Name",
                        name: "productName",
                        input: true
                    },
                    {
                        label: "category",
                        name: "category",
                        select: true,
                        option: [
                            { label: "Fiction", value: "fiction" },
                            { label: "Non-Fiction", value: "non_fiction" },
                            { label: "Other", value: "other" },
                        ]
                    },
                    {
                        label: "Brand",
                        name: "brand",
                        input: true
                    },
                    {
                        label: "Product Description",
                        name: "productDescription",
                        textarea: true
                    }
                ]}
            />
            <FormGroup
                title={"Step 2"}
                subtitle={"upload product images and set pricing & inventory"}
                formCol1={[
                    {
                        label: "Product Images",
                        name: "productImages",
                        upload: true
                    }
                ]}
            />
            <FormGroup
                title={"Step 3"}
                subtitle={"Set pricing & inventory"}
                formCol2={[
                    {
                        label: "Price",
                        name: "price",
                        input: true
                    },
                    {
                        label: "discount",
                        name: "discount",
                        input: true
                    }
                ]}
                
            />

        </>
    );
}