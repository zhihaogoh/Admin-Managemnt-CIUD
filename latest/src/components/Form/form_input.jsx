import { SearchOutlined } from "@ant-design/icons";
import { Input } from "antd";
import PropTypes from "prop-types";

export default function FormInput({ input, placeholder, value, onChange }) {

  return (
    <>
      {input === true ? (
        <Input
          placeholder={placeholder}
          prefix={<SearchOutlined />}
          value={value}
          onChange={onChange}
        />
      ) : (
        ""
      )}
    </>
  );
}

FormInput.propTypes = {
  input: PropTypes.bool.isRequired,
  placeholder: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired
};
