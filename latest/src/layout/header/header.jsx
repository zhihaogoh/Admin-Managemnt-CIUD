import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { Button, Input, Layout, theme } from "antd";
import DropDown from "../../components/DropDownMenu/drop_down";
import profileLogo from "../../assets/image/HavanLogo.png";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { getAdmin } from "../../auth/auth";

const { Header } = Layout;
export default function AdminHeader({ collapsed, setCollapsed }) {
  const {
    token: { colorBgContainer },
  } = theme.useToken();
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    const loadProfile = async () => {
      try {
        const result = await getAdmin();
        setAdmin(result?.admin ?? result);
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
      <Header
        style={{
          padding: 0,
          background: colorBgContainer,
          display: "grid",
          gridTemplateColumns:
            "minmax(64px, 1fr) minmax(0, 2fr) minmax(64px, 1fr)",
          alignItems: "center",
        }}
      >
        <Button
          type="text"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={() => setCollapsed(!collapsed)}
          style={{
            fontSize: "16px",
            width: 64,
            height: 64,
          }}
        />
        <Input
          className="search-form"
          aria-label="Search items and orders"
          style={{ width: "100%", height: 32 }}
          placeholder="Search, items, orders ..."
          prefix={<SearchOutlined />}
        />
        <div
          className="profile"
          style={{ justifySelf: "end", marginRight: 16 }}
        >
          {loading ? (
            <span role="status">Loading profile...</span>
          ) : error ? (
            <span role="alert">Unable to load profile</span>
          ) : admin ? (
            <DropDown
              img={profileLogo}
              account={admin.first_name ?? ""}
              position={admin.admin_role ?? ""}
            />
          ) : null}
        </div>
      </Header>
    </>
  );
}

AdminHeader.propTypes = {
  collapsed: PropTypes.bool.isRequired,
  setCollapsed: PropTypes.func.isRequired,
};
