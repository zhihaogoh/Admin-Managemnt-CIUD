import { AccountBookFilled, DownOutlined, LogoutOutlined, SettingOutlined } from "@ant-design/icons";
import { Dropdown, Space } from "antd";
import PropTypes from "prop-types";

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
    label: <a href="/login">Change Password</a>,
    icon: <LogoutOutlined />,
  },
];
export default function DropDown({ account, position, img }) {
  return (
    <>
      <img src={img} alt={img} />
      <div className="account">
        <span>{account}</span>
        <span>{position}</span>
      </div>
      <Dropdown menu={{ items }}>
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
