import { DeleteOutlined, EditFilled } from "@ant-design/icons";
import { Button, Card, message, Popconfirm, Space } from "antd";
import PropTypes from "prop-types";
import TableListing from "../table_listnig/table_listing";

export default function ListingCustomer({ customer }) {
  return (
    <Card>
      <TableListing
        data={customer}
        rowKey="id"
        pagination={5}
        scroll={1100}
        columns={[
          {
            title: "ID",
            dataIndex: "id",
            key: "id",
            render: (text) => <a>{text}</a>,
          },
          {
            title: "Customer name",
            dataIndex: "first_name",
            key: "first_name",

            render: (_, record) => {
              return (
                <div className="list_book">
                  <div className="d-flex flex-column gap-2">
                    <h1>
                      {record.first_name}
                      {record.last_name}
                    </h1>
                  </div>
                </div>
              );
            },
          },
          {
            title: "Email",
            dataIndex: "email",
            key: "email",
          },

          {
            title: "Type",
            key: "role",
            render: (_, record) => record.admin_role ?? record.user_role ?? "-",
          },
          {
            title: "Phone number",
            dataIndex: "phone_number",
            key: "phone_number",
          },
          {
            title: "Action",
            key: "action",
            render: () => (
              <Space size="medium">
                <Button className="p-0 border-0">
                  <EditFilled />
                </Button>
                <Popconfirm
                  title="Delete customer"
                  description="Are you sure you want to delete this customer?"
                  okText="Delete"
                  cancelText="Cancel"
                  okButtonProps={{ danger: true }}
                  onConfirm={() => {
                    message.success("Customer deleted successfully");
                  }}
                >
                  <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    aria-label="Delete customer"
                  />
                </Popconfirm>
              </Space>
            ),
          },
        ]}
      />
    </Card>
  );
}

ListingCustomer.propTypes = {
  customer: PropTypes.arrayOf(
    PropTypes.shape({
      first_name: PropTypes.string.isRequired,
      last_name: PropTypes.string.isRequired,
      email: PropTypes.string.isRequired,
      user_role: PropTypes.string.isRequired,
      admin_role: PropTypes.string.isRequired,
      phone_number: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.oneOf([null]),
      ]),
    }),
  ),
};
