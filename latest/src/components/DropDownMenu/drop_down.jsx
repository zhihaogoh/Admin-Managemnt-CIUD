import { AccountBookFilled, DownOutlined, LogoutOutlined, SettingOutlined } from "@ant-design/icons";
import { Dropdown, Space, message } from "antd";
import PropTypes from "prop-types";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../context/context";

const items = [
  {
    key: "1",
    label: "My Account",
    disabled: true,
  },
  {
    type: "divider",
  },
  {
    key: "2",
    label: <a href="/profile">Profile</a>,
    icon: <AccountBookFilled />,
  },
  {
    key: "3",
    label: <a href="/change_password">Change Password</a>,
    icon: <SettingOutlined />,
  },
    {
    key: "4",
    label: "Logout",
    icon: <LogoutOutlined />,
  },
];
export default function DropDown({ account, position, img }) {
  const { logoutAdmin } = useAuth();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();

  const handleMenuClick = async ({ key }) => {
    if (key !== "4" || loggingOut) return;
    setLoggingOut(true);
    try {
      await logoutAdmin();
      navigate("/login", { replace: true });
    } catch (error) {
      messageApi.error(error.message || "Unable to log out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  const menuItems = items.map((item) => item.key === "4"
    ? { ...item, disabled: loggingOut, label: loggingOut ? "Logging out..." : "Logout" }
    : item);

  return (
    <>
      {contextHolder}
      <img src={img} alt={img} />
      <div className="account">
        <span>{account}</span>
        <span>{position}</span>
      </div>
      <Dropdown menu={{ items: menuItems, onClick: handleMenuClick }}>
        <a href={items.link} onClick={(e) => e.preventDefault()}>
          <Space>
            <DownOutlined />
          </Space>
        </a>
      </Dropdown>
    </>
  );
}

DropDown.propTypes ={
    account: PropTypes.string.isRequired,
    img: PropTypes.string.isRequired,
    position: PropTypes.string.isRequired
}
