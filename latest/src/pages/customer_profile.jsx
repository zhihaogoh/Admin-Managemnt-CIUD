import { DisconnectOutlined, InfoCircleFilled, SaveFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import FormGroup from "../components/form_group/form_group";

export default function CustomerProfile() {
    return (
        <>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" }, { name: "Customer", path: "/customer" }, { name: "Customer Profile" }]} />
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
            <FormGroup
                icon={<InfoCircleFilled />}
                title={"Customer Profile"}
                subtitle={"Configure personal identification, billing tier, contact addresses, credit limits, and system access permissions."}
                formCol2={[
                    {
                        label: "First Name",
                        name: "firstName",
                        input: true
                    },
                    {
                        label: "Last Name",
                        name: "lastName",
                        input: true
                    },
                    {
                        label: "Email",
                        name: "email",
                        input: true
                    },
                    {
                        label: "Phone Number",
                        name: "phoneNumber",
                        input: true
                    },
                ]}
                formCol3={[
                    {
                        label: "Billing Tier",
                        name: "billingTier",
                        select: true,
                        option: [
                            { label: "Tier 1", value: "tier1" },
                            { label: "Tier 2", value: "tier2" },
                            { label: "Tier 3", value: "tier3" },
                        ]
                    },
                    {
                        label: "Credit Limit",
                        name: "creditLimit",
                        input: true
                    },
                    {
                        label: "System Access",
                        name: "systemAccess",
                        select: true,
                        option: [
                            { label: "Admin", value: "admin" },
                            { label: "User", value: "user" },
                            { label: "Guest", value: "guest" },
                        ]
                    },
                ]}

            />
        </>
    )
}