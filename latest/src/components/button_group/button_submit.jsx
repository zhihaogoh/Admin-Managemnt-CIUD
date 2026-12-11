import { Button } from "antd";
import PropTypes from "prop-types";

export default function ButtonSubmit({button}){
    const handleButtonClick = (item) => {
    item.onClick();
  };
    return(
        <div className="submit_group">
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
    button: PropTypes.arrayOf(
        PropTypes.shape({
          name: PropTypes.string.isRequired,
          icon: PropTypes.elementType.isRequired,
          link: PropTypes.string,
          onClick: PropTypes.func,
        }),
      ),
}