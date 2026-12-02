import PropTypes from "prop-types";
import TitleAndSubtitle from "../title/title&subtitle";
import { Card } from "antd";
import FormGroupInput from "../Form/form_group_input";

export default function FormGroup({ icon, title, subtitle, formCol1, formCol2, formCol3 }) {
    return (
        <>
            <div className="form-group my-4">
                <div className=" d-flex align-items-center gap-2">
                    <div className="icon">
                        {icon}
                    </div>
                    <TitleAndSubtitle
                        title={title}
                        subtitle={subtitle}
                    />
                </div>
                <Card className="mt-3">


                    <div className="row">
                        {formCol2 && formCol2.map((item, index) => (

                            <div key={index} className="col-6">
                                <div className="mb-3">
                                    <FormGroupInput form={[item]} />
                                </div>
                            </div>

                        ))}
                    </div>
                    <div className="row">
                        {formCol3 && formCol3.map((item, index) => (
                            <div key={index} className="col-4">
                                <div className="mb-3">
                                    <FormGroupInput form={[item]} />
                                </div>
                            </div>

                        ))}
                    </div>
                    <div className="row">
                        {formCol1 && formCol1.map((item, index) => (
                            <div key={index} className="col-12">
                                <div className="mb-3">
                                    <FormGroupInput form={[item]} />
                                </div>
                            </div>
                        ))}
                    </div>
                </Card >
            </div>
        </>
    )
}

FormGroup.propTypes = {
    icon: PropTypes.element.isRequired,
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string.isRequired,
    formCol2: PropTypes.arrayOf(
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
            }))
        })
    ),
    formCol1: PropTypes.arrayOf(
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
            }))
        })
    ),
    formCol3: PropTypes.arrayOf(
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
            }))
        })
    ),


};