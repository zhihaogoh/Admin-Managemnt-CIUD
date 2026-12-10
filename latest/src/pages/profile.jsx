import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";

export default function Profile() {
    return (
        <>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" }, { name: "Profile" }]} />
            <Title title={"Your Profile"} />
            <Subtitle
            status={false}
                detail={
                    "Manage your personal administrator account details and contact information."
                }

            />
        </>
    )
}