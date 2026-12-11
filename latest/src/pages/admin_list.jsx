import { DownloadOutlined, FileAddFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import { useNavigate } from "react-router";
import Fliter from "../components/fliter/fliter";
import ListingCustomer from "../components/customer/listing_customer";
import { users } from "../data/data";

export default function AdminList() {
    const navigate = useNavigate()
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
            <Fliter
                    placeholder="Search by customer name, email, company, phone, ID..."
                    categories={[
                      {
                        value: 0,
                        label: "Categories type",
                      },
                      {
                        value: 1,
                        label: "Member",
                      },
                      {
                        value: 2,
                        label: "Non member",
                      },
                      {
                        value: 3,
                        label: "Company",
                      },
                    ]}
                  />
                  <ListingCustomer customer={users} />

        </>
    )
}