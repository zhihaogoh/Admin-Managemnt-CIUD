import { CheckOutlined, DownloadOutlined, RedoOutlined, ShoppingCartOutlined, WalletFilled, WarningFilled } from "@ant-design/icons";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import { orders } from "../data/data";
import Fliter from "../components/fliter/fliter";
import CardReport from "../components/card/card_report";
import Order from "../components/order_record/order";

export default function OrderRecord() {

    return (
        <>
            <BreadCrumb items={[{ name: "Dashboard", path: "/" },
            { name: "Order Record" },
            ]} />
            <Title title={"Order Record"} />
            <Subtitle
              status ={true}
                detail={
                    "Real-time telemetry, core business metrics, fulfillment health, and recent warehouse activities."
                }
                datePicker={true}
                button={[
                    {
                        name: "Refresh",
                        icon: RedoOutlined,
                    },
                    {
                        name: "Export",
                        icon: DownloadOutlined,
                    },
                ]}
            />
             <CardReport
                    card_report={[
                      {
                        title: "Total Active Skus",
                        total: 1420,
                        percentage: 32,
                        sub: "this month",
                        icon: CheckOutlined,
                        statistic: true,
                      },
                      {
                        title: "Low Stock Alerts",
                        total: 14,
                        subtitle: "Items",
                        sub: "Requires reorder attention",
                        icon: WarningFilled,
                        progress: true,
                      },
                      {
                        title: "Inventory Valuation",
                        total_amount: 850000.0,
                        icon: WalletFilled,
                        percentage: 4.2,
                        sub: "cost basis vs Q3",
                        statistic: true,
                      },
                      {
                        title: "Out for stock",
                        total: 3,
                        subtitle: "Items",
                        sub: (
                          <>
                            <ShoppingCartOutlined /> In transit: 420 units
                          </>
                        ),
                        icon: ShoppingCartOutlined,
                        status: true,
                        report_detail: "Replenishment ETA",
                        report_detail_data: "Tomorrow 08:00",
                      },
                    ]}
                  />
                  <Fliter
                    placeholder="Search by product name, SKU, barcode, supplier..."
                    categories={[
                      {
                        value: 0,
                        label: "All Categories",
                      },
                      {
                        value: 1,
                        label: "Fiction",
                      },
                      {
                        value: 2,
                        label: "Non Fiction",
                      },
                      {
                        value: 3,
                        label: "History",
                      },
                    ]}
                    status={[
                      {
                        value: 0,
                        label: "All Status",
                      },
                      {
                        value: 1,
                        label: "Packing",
                      },
                      {
                        value: 2,
                        label: "Deliver",
                      },
                      {
                        value: 3,
                        label: "Recliver",
                      },
                    ]}
            
                  />
                  <Order orders={orders} />
        </>
    );
}