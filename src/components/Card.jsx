import PropTypes from 'prop-types';

const Card = ({children, onDelete, onClick}) => {
  const style = {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    position: "relative",
    background: "white"
  }

  const deleteBtnStyle = {
    position: "absolute",
    top: "8px",
    right: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    color: "#c00"
  }

  return(
    <div
      style={style}
      onClick={onClick}
    >
      <span style={deleteBtnStyle} onClick={(e) => {
        e.stopPropagation()
        onDelete()
      }}>✖</span>
      {children}
    </div>
  )
}

export default Card

Card.propTypes = {
    children: PropTypes.element,
    onDelete: PropTypes.func,
    onClick: PropTypes.func
};
