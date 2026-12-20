import {
  DashboardFilled,
  OrderedListOutlined,
  ProductFilled,
  UserAddOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Layout, Menu } from "antd";
import PropTypes from "prop-types";
import { useLocation, useNavigate } from "react-router-dom";
const { Sider } = Layout;
export default function Sidebar({ collapsed }) {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedKey = location.pathname === "/" ? "/" : location.pathname.slice(1);
  const items = [
    {
      key: "/",
      icon: <DashboardFilled />,
      label: "Dashboard",
    },
    {
      key: "product",
      icon: <ProductFilled />,
      label: "Product",
      children: [
        { key: 'product', label: 'List product' },
        { key: 'new_product', label: 'Add product' },
      ],
    },
    {
      key: "order_record",
      icon: <OrderedListOutlined />,
      label: "Order",
      
    },
    {
      key: "customer",
      icon: <UserOutlined />,
      label: "Customer",
      children: [
        { key: 'customer', label: 'List customer' },
        { key: 'customer_profile', label: 'Add customer' },
      ],
    },
    {
      key: "admin",
      icon: <UserAddOutlined />,
      label: "Employee",
      children: [
        { key: 'admin', label: 'List admin' },
        { key: 'admin_form', label: 'Add admin' },
      ],
    },
  ];
  return (
    <>
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <div className="logo">
          {!collapsed ? (
            <h1>Book Haven Admin</h1>
          ) : (
            <img
              className="logo"
              src="./src/assets/image/HavanLogo.png"
              alt="../assets/image/HavanLogo.png"
            />
          )}
        </div>
        <div className="demo-logo-vertical" />
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          items={items}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>
    </>
  );
}
Sidebar.propTypes = {
  collapsed: PropTypes.bool.isRequired,
};
