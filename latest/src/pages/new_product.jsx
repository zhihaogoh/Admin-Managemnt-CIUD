import { DisconnectOutlined, SaveFilled, WarningFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import FormGroup from "../components/form_group/form_group";
import { Form } from "antd";

export default function NewProduct() {
    return (
        <Form>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" },
            { name: "Product & Inventory", path: "/product" },
            { name: "New Product & Stock Entry" },

            ]} />
            <Title title={"New Product & Stock Entry"} />
            <Subtitle
                status={true}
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
                title={"Step 1 : Product Information & Category Assignment"}
                formCol1={[
                    {
                        label: "Product Name",
                        name: "productName",
                        rules: [{ required: true, whitespace: true, message: "Please enter your product" }],
                        input: true
                    },
                    {
                        label: "Category",
                        name: "category",
                        select: true,
                        rules: [{ required: true, whitespace: true, message: "Please select your category" }],

                        option: [
                            { label: "Please select category", value: "default", disabled: "disabled" },
                            { label: "Fiction", value: "fiction" },
                            { label: "Non-Fiction", value: "non_fiction" },
                            { label: "Other", value: "other" },
                        ]
                    },
                    {
                        label: "Brand",
                        name: "brand",
                        rules: [{ required: true, whitespace: true, message: "Please enter your brand" }],
                        input: true
                    },
                    {
                        label: "Product Description",
                        name: "productDescription",
                        rules: [{ required: true, whitespace: true, message: "Please enter your product description" }],
                        textarea: true
                    }
                ]}
            />
            <FormGroup
                title={"Step 2 : Upload Product Images & Media"}
                formCol1={[
                    {
                        label: "Please Upload product images",
                        name: "productImages",
                        rules: [{ required: true, whitespace: true, message: "Please upload your product image" }],
                        upload: true
                    }
                ]}
            />
            <FormGroup
                title={"Step 3 : Set Pricing & discount"}
                formCol3={[
                    {
                        label: "Price",
                        name: "price",
                        rules: [{ required: true, whitespace: true, message: "Please enter your price" }],
                        input: true
                    },
                    {
                        label: "Discount",
                        name: "discount",
                        rules: [{ required: true, whitespace: true, message: "Please enter your discount" }],
                        input: true
                    },
                    {
                        label: "Total price",
                        name: "totalPrice",
                        disabled: "disabled",
                        input: true
                    }
                ]}
                CardIcon={<WarningFilled />}
                noties={"SST is 6% mandatory for all products sold in Malaysia. the SST is included in the product price."}
            />
            <FormGroup
                title={"Step 4 : Set Inventory & Stock"}
                formCol3={[
                    {
                        label: "SKU",
                        rules: [{ required: true, whitespace: true, message: "Please enter your SKU" }],
                        name: "sku",
                        input: true
                    },
                    {
                        label: "ISBN",
                        rules: [{ required: true, whitespace: true, message: "Please enter your ISBN" }],
                        name: "ISBN",
                        input: true
                    },
                    {
                        label: "Quantity",
                        name: "quantity",
                        rules: [{ required: true, whitespace: true, message: "Please enter your Quantity" }],
                        input: true
                    },
                ]}
                // formCol1={[
                //     {
                //         label: "Warehouse Location",
                //         name: "warehouseLocation",
                //         input: true
                //     },
                // ]}
            />
            <FormGroup
                title={"Step 5 : Set status & visibility"}
                formCol1={[
                    {
                        label: "Active stock product",
                        name: "status",
                        switch: true
                    },
                ]}
            />


        </Form>
    );
}
