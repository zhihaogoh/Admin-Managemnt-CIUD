import PropTypes from "prop-types";
import Title from "../title/title";
import { Table } from "antd";
export default function TableListing({
  title,
  columns,
  data,
  rowKey = "key",
  pagination,
  scroll,
}) {
  return (
    <>
      <div className="table_llisting">
        {title ? <Title title={title} /> : ""}
        <Table
          columns={columns}
          dataSource={data}
          rowKey={rowKey}
          pagination={{ pageSize: pagination }}
          scroll={{ x: scroll }}
        />
      </div>
    </>
  );
}

TableListing.propTypes = {
  title: PropTypes.string,
  rowKey: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      dataIndex: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
      key: PropTypes.string.isRequired,
      render: PropTypes.func,
    }),
  ),
  data: PropTypes.arrayOf(PropTypes.object),
 
  pagination: PropTypes.number.isRequired,
  scroll: PropTypes.number.isRequired,
};
