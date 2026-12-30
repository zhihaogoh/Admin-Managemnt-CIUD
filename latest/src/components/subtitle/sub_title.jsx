import PropTypes from "prop-types";
import Datepicker from "../Datepicker/datepicker";
import { Button } from "antd";

export default function Subtitle({ type, detail, button, datePicker, status }) {
  const handleButtonClick = (item) => {
    if (typeof item.onClick === "function") {
      item.onClick();
      console.log("loading")
    }
  };
  return (
    <div className="subtitle my-3">
      <p>{detail}</p>
      {/* display only laptop 15' */}
      {status === true ? (
        <>
          <div className="d-none d-xl-flex gap-3">
            {datePicker === true ? <Datepicker /> : ""}

            {button.map((item, index) => {
              const Icon = item.icon; //设置icon 的data
              return (
                <Button
                  htmlType={item.type ?? type ?? "button"}
                  key={index}
                  icon={<Icon />}
                  loading={item.loading}
                  onClick={() => handleButtonClick(item)}
                >
                  {item.name}
                </Button>
              );
            })}
          </div>

          <div className="d-flex d-xl-none flex-column">
            {datePicker === true ? <Datepicker /> : ""}

            <div className="mt-2 d-flex d-xl-none justify-content-start gap-3">
              {button.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Button
                    htmlType={item.type ?? type ?? "button"}
                    key={index}
                    icon={<Icon />}
                    loading={item.loading}
                    onClick={() => handleButtonClick(item)}
                  >
                    {item.name}
                  </Button>
                );
              })}
            </div>
          </div>
        </>
      ) : (
        ""
      )}
    </div>
  );
}

Subtitle.propTypes = {
  type: PropTypes.string,
  detail: PropTypes.string.isRequired,
  button: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      type: PropTypes.oneOf(["button", "submit", "reset"]),
      icon: PropTypes.elementType.isRequired,
      link: PropTypes.string,
      onClick: PropTypes.func,
      loading: PropTypes.bool,

    }),
  ),
  status: PropTypes.bool.isRequired,
  datePicker: PropTypes.bool.isRequired,
};
