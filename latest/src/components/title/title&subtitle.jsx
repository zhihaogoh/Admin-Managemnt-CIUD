import PropTypes from "prop-types";

export default function TitleAndSubtitle({ title, subtitle }) {
    return (
        <>
            <div className="d-flex flex-column gap-1">
                <h5 className="m-0">{title}</h5>
                <p className="m-0">{subtitle}</p>
            </div>
        </>
    )
}
TitleAndSubtitle.propTypes = {
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string.isRequired
};