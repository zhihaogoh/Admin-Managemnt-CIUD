import { DownloadOutlined, FileAddFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import { useNavigate } from "react-router";
import Fliter from "../components/fliter/fliter";
import ListingCustomer from "../components/customer/listing_customer";
import { useEffect, useState } from "react";
import { getListAdmin } from "../auth/auth";

export default function AdminList() {
    const navigate = useNavigate();
    const [admin, setAdmin] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;
        const loadProfile = async () => {
            try {
                const result = await getListAdmin();
                setAdmin(result?.admins ?? result);
                console.log(result)
            } catch (error) {
                if (active) setError(error.message);
            } finally {
                if (active) setLoading(false);
            }
        };
        loadProfile();
        return () => { active = false; };
    }, [])
    return (
        <>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" }, { name: "Admin list" }]} />
            <Title title={"Admin list"} />
            <Subtitle
                status={true}
                detail={
                    "Manage your personal administrator account details and contact information."
                }
                datePicker={false}
                button={[
                    {
                        name: "Export Admin List",
                        icon: DownloadOutlined,
                    },
                    {
                        name: "Add admin",
                        icon: FileAddFilled,
                        link: "/admin_form",
                        onClick: () => {
                            navigate("/admin_form");
                        }
                    },
                ]}
            />
            {loading ? (
                <span role="status">Loading profile...</span>
            ) : error ? (
                <span role="alert">Unable to load profile</span>
            ) : admin ? (
                <>
                    <Fliter
                        placeholder="Search by customer name, email, company, phone, ID..."
                        categories={[
                            {
                                value: 0,
                                label: "Categories type",
                            },
                            {
                                value: 1,
                                label: "Admin",
                            },
                            {
                                value: 2,
                                label: "Super admin",
                            },
                            {
                                value: 3,
                                label: "Admin Suppilier / Stock",
                            },
                        ]}
                    />
                    <ListingCustomer customer={admin}  link={"update_admin_form"}/>
                </>
            ) : null}

        </>
    )
}