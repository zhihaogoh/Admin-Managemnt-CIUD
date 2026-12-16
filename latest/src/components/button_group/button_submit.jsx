import { Button } from "antd";
import PropTypes from "prop-types";

export default function ButtonSubmit({ classLogin, button }) {
  const handleButtonClick = (item) => {
    item.onClick();
  };
  return (
    <div className={classLogin === "login" ? "login" : "submit_group"}>
      {button.map((item, index) => {
        const Icon = item.icon;
        return (
          <Button
            key={index}
            icon={<Icon />}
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
  classLogin: PropTypes.string.isRequired,
  button: PropTypes.arrayOf(
    PropTypes.shape({
      class: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      icon: PropTypes.elementType.isRequired,
      link: PropTypes.string,
      onClick: PropTypes.func,
    }),
  ),
}