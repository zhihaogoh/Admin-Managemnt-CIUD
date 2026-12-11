import { Checkbox, Input, Select } from "antd";
import PropTypes from "prop-types";
import { PlusOutlined } from '@ant-design/icons';
import { Image, Upload } from 'antd';
import { useState } from 'react';

const getBase64 = (file) =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
    });
export default function FormGroupInput({ form }) {
    const [previewOpen, setPreviewOpen] = useState(false);
    const [previewImage, setPreviewImage] = useState('');
    const [fileList, setFileList] = useState([]);
    const handlePreview = async (file) => {
        if (!file.url && !file.preview) {
            file.preview = await getBase64(file.originFileObj);
        }

        setPreviewImage(file.url || file.preview);
        setPreviewOpen(true);
    };

    const handleChange = ({ fileList: newFileList }) =>
        setFileList(newFileList);

    const uploadButton = (
        <button style={{ border: 0, background: 'none' }} type="button">
            <PlusOutlined />
            <div style={{ marginTop: 8 }}>Upload</div>
        </button>
    );
    return (
        <>
            {form.map((item, index) => {
                const isPhoneNumber = item.name.toLowerCase().includes("phone");
                const isDate = item.name.toLowerCase().includes("date");
                return (
                    <div key={index}>
                        {item.switch !== true && (
                            <label htmlFor={item.name} className="form-label">
                                {item.label}
                            </label>
                        )}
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
                        {
                            item.upload === true && (
                                <>
                                    <Upload
                                        action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
                                        listType="picture-card"
                                        fileList={fileList}
                                        onPreview={handlePreview}
                                        onChange={handleChange}
                                    >
                                        {fileList.length >= 8 ? null : uploadButton}
                                    </Upload>
                                    {previewImage && (
                                        <Image
                                            styles={{ root: { display: 'none' } }}
                                            preview={{
                                                open: previewOpen,
                                                onOpenChange: (open) => setPreviewOpen(open),
                                                afterOpenChange: (open) => !open && setPreviewImage(''),
                                            }}
                                            src={previewImage}
                                        />
                                    )}
                                </>
                            )
                        }
                        {
                            item.switch === true && (
                                <Checkbox
                                    name={item.name}
                                    type="checkbox"
                                >
                                    {item.label}
                                </Checkbox>
                            )
                        }
                        {
                            item.password === true && (
                                <Input.Password
                                    name={item.name}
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
            textarea: PropTypes.bool,
            switch: PropTypes.bool,
            password : PropTypes.bool
        })
    )

};
