import { Input, Select } from "antd";
import PropTypes from "prop-types";

export default function FormGroupInput({ form }) {
    return (
        <>
            {form.map((item, index) => {
                const isPhoneNumber = item.name.toLowerCase().includes("phone");
                const isDate = item.name.toLowerCase().includes("date");
                return (
                    <div key={index}>
                        <label htmlFor={item.name} className="form-label">
                            {item.label}
                        </label>
                        {
                            item.input === true ? (
                                <Input

                                    label={item.label}
                                    name={item.name}
                                    placeholder={item.placeholder}
                                    value={item.value}
                                    type={isPhoneNumber ? "number" : isDate ? "date" : "text"}
                                    onChange={item.onChange}
                                />
                            ) : (
                                ""
                            )
                        }
                        {
                            item.select === true ? (
                                <Select
                                    label={item.label}
                                    name={item.name}
                                    className="w-100"
                                    defaultValue={item.option[0]?.label}
                                    options={item.option}
                                />
                            ) : (
                                ""
                            )
                        }
                        {
                            item.textarea === true && (
                                <textarea
                                    label={item.label}
                                    name={item.name}
                                    className="form-control"
                                    placeholder={item.placeholder}
                                    value={item.value}
                                    onChange={item.onChange}
                                />
                            )
                        }
                    </div>
                )
            })}
        </>
    );
}

FormGroupInput.propTypes = {
    form: PropTypes.arrayOf(
        PropTypes.shape({
            label: PropTypes.string.isRequired,
            name: PropTypes.string.isRequired,
            input: PropTypes.bool.isRequired,
            select: PropTypes.bool.isRequired,
            placeholder: PropTypes.string,
            value: PropTypes.string,
            onChange: PropTypes.func,
            option: PropTypes.arrayOf(PropTypes.shape({
                label: PropTypes.string.isRequired,
                value: PropTypes.string.isRequired
            })),
            textarea: PropTypes.bool
        })
    )

};
