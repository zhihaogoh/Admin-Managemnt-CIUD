import { Button } from "antd";
import PropTypes from "prop-types";

export default function ButtonSubmit({ type, classLogin, button }) {
  const handleButtonClick = (item) => {
    if (typeof item.onClick === "function") {
      item.onClick();
    }
  };
  return (
    <div className={classLogin === "login" ? "login" : "submit_group"}>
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
  )
}

ButtonSubmit.propTypes = {
  type: PropTypes.string,
  classLogin: PropTypes.string.isRequired,
  button: PropTypes.arrayOf(
    PropTypes.shape({
      type: PropTypes.oneOf(["button", "submit", "reset"]),
      class: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      icon: PropTypes.elementType.isRequired,
      link: PropTypes.string,
      onClick: PropTypes.func,
      loading: PropTypes.bool,
    }),
  ),
}
