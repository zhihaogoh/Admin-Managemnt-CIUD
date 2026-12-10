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
                        //   {
                        //     title: "Category",
                        //     dataIndex: ["category", "categories_name"],
                        //     key: "category",
                        //   },
                        //   {
                        //     title: "Items",
                        //     dataIndex: "book_quantity",
                        //     key: "book_quantity",
                        //     render: (_, record) => {
                        //       const stock = record.book_quantity ?? 0;
                        //       const maxStock = record.book_quantity_max ?? 0;
                        //       const reorderLevel = Math.ceil(maxStock * 0.2);
                        //       const percentage =
                        //         maxStock > 0 ? Math.min((stock / maxStock) * 100, 100) : 0;

                        //       const isOut = stock === 0;
                        //       const isLow = stock > 0 && stock <= reorderLevel;

                        //       const color = isOut ? "#ff4d4f" : isLow ? "#faad14" : "#52c41a";

                        //       const label = isOut
                        //         ? `Stock out`
                        //         : isLow
                        //           ? `Reorder at ${reorderLevel}`
                        //           : "Max stock";
                        //       return (
                        //         <div style={{ minWidth: 140 }}>
                        //           <Flex justify="space-between">
                        //             <Typography.Text style={{ color }}>
                        //               {stock} units
                        //             </Typography.Text>

                        //             <Typography.Text type="secondary" style={{ fontSize: 11 }}>
                        //               {label}
                        //             </Typography.Text>
                        //           </Flex>

                        //           <Progress
                        //             percent={percentage}
                        //             showInfo={false}
                        //             strokeColor={color}
                        //             size="small"
                        //           />
                        //         </div>
                        //       );
                        //     },
                        //   },

                        //  
                        //   {
                        //     title: "Action",
                        //     key: "action",
                        //     render: () => (
                        //       <Space size="medium">
                        //         <Button className="p-0 border-0">
                        //           <EditFilled />
                        //         </Button>
                        //       </Space>
                        //     ),
                        //   },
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
            tracking_no : PropTypes.string.isRequired,
            category: PropTypes.shape({
                categories_name: PropTypes.string.isRequired,
            }),
        }),
    ).isRequired,
};