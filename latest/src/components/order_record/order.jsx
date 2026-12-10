import { Card } from "antd";
import TableListing from "../table_listnig/table_listing";
import PropTypes from "prop-types";

export default function Order({ orders }) {
    return (
        <>
            <Card>
                <TableListing
                    data={orders}
                    rowKey="id"
                    pagination={5}
                    scroll={1000}
                    columns={[
                        {
                            title: "Order number",
                            dataIndex: "order_number",
                            key: "order_number",
                            render: (text) => <a>{text}</a>,
                        },
                        {
                            title: "Purchase date",
                            dataIndex: "placed_at",
                            key: "place_at",
                        },
                        {
                            title: "Customer",
                            dataIndex: "user_id",
                            key: "user_id",
                        },
                        {
                            title: "Total amount",
                            dataIndex: "subtotal",
                            key: "subtotal",
                            render: (subtotal) => {
                                return <span>RM{subtotal}</span>;
                            },
                        },
                        {
                            title: "Status",
                            dataIndex: "status",
                            key: "status",
                            render: (status) => {
                                return (
                                    <div className="d-flex justify-content-center">
                                        {status === "delivered" ? (
                                            <span className="bg-success p-2 stock">Delivered</span>
                                        ) : status === "cancelled" ? (
                                            <span className="bg-danger p-2 stock ">Cancel</span>
                                        ) : status === "pending" ? (
                                            <span className="bg-warning p-2 stock ">Pending</span>
                                        ) : ""}
                                    </div>
                                );
                            },
                        },
                        {
                            title: "Tracking no",
                            dataIndex: "tracking_no",
                            key: "tracking_no",
                        }
                    ]}
                />
            </Card>
        </>
    )
}

Order.propTypes = {
    orders: PropTypes.arrayOf(
        PropTypes.shape({
            order_number: PropTypes.string.isRequired,
            user_id: PropTypes.string.isRequired,
            status: PropTypes.string.isRequired,
            placed_at: PropTypes.string.isRequired,
            subtotal: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
            book_quantity_max: PropTypes.number.isRequired,
            tracking_no: PropTypes.string.isRequired,
            category: PropTypes.shape({
                categories_name: PropTypes.string.isRequired,
            }),
        }),
    ).isRequired,
};