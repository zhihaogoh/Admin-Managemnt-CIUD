import RefIcon from "@ant-design/icons/es/icons/HistoryOutlined";
import BreadCrumb from "../components/Breadcrumb/breadcrumb";
import Subtitle from "../components/subtitle/sub_title";
import Title from "../components/title/title";
import {
  CheckOutlined,
  DownloadOutlined,
  FileAddFilled,
  ShoppingCartOutlined,
  WalletFilled,
  WarningFilled,
} from "@ant-design/icons";
import CardReport from "../components/card/card_report";
import Fliter from "../components/fliter/fliter";
import { product } from "../data/data";
import ListingProduct from "../components/product/listing_product";
import { useNavigate } from "react-router";

export default function Product() {
  const navigate = useNavigate();
  return (
    <>
      <BreadCrumb
        items={[
          { name: "Dashboard", path: "/" },
          { name: "Product & Inventory" },
        ]}
      />
      <Title title={"Products & Inventory"} />
      <Subtitle
      status ={true}
        detail={
          "Monitor real-time warehouse stock, SKU variants, reorder thresholds, and pricing across sales channels."
        }
        datePicker={false}
        button={[
          {
            name: "Refresh",
            icon: RefIcon,
          },
          {
            name: "Export",
            icon: DownloadOutlined,
          },
          {
            name: "Add Product",
            icon: FileAddFilled,
            link: "/new_product",
            onClick: () => {
              navigate("/new_product");
            }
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
      <ListingProduct product={product} />
    </>
  );
}
