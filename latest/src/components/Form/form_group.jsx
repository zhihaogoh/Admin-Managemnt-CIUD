import { Button, Form, Input, Space } from "antd";
import PropTypes from "prop-types";
import { useState } from "react";

export default function FromGroup({form_group}) {
    const [form] = Form.useForm();
    const [submittable, setSubmittable] = useState(false);

    const handleChange = () => {
        form
            .validateFields({ validateOnly: true })
            .then(() => setSubmittable(true))
            .catch(() => setSubmittable(false));
    };

    return (
        <Form
            form={form}
            name="validateOnly"
            layout="vertical"
            autoComplete="off"
            onFieldsChange={handleChange}
        >
            {form_group.map((item, index) => (
                <Form.Item
                    key={index}
                    name={item.name}
                    label={item.label}
                    rules={[{ required: true }]}
                    value={item.value}
                    onChange={item.onChange}
                >
                    <Input />
                </Form.Item>
            ))}
            <Form.Item>
                <Space>
                    <Button type="primary" htmlType="submit" disabled={!submittable}>
                        Submit
                    </Button>
                    <Button htmlType="reset">Reset</Button>
                </Space>
            </Form.Item>
        </Form>
    );
}

FromGroup.propTypes = {
    form_group: PropTypes.arrayOf(
        PropTypes.shape({
            name: PropTypes.string.isRequired,
            label: PropTypes.string.isRequired,
            value: PropTypes.string.isRequired,
            onChange: PropTypes.func.isRequired,
        }))
}
