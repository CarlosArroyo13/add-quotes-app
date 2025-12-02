import PropTypes from "prop-types";

const NewQuote = ({quote, author, onQuoteChange, onAuthorChange, onAdd}) => {
  return(
    <div>
      <strong><p>Crear Nueva quote</p></strong>
      <input
        placeholder="Escribe tu quote"
        value={quote}
        onChange={(e)=>onQuoteChange(e.target.value)}
      />
      <input
        placeholder="Autor"
        value={author}
        onChange={(e)=>onAuthorChange(e.target.value)}
      />
      <button
        onClick={onAdd}
      >Crear Quote</button>
    </div>
  )
}


NewQuote.propTypes = {
  quote: PropTypes.string,
  author: PropTypes.string,
  onQuoteChange: PropTypes.func,
  onAuthorChange: PropTypes.func,
  onAdd: PropTypes.func
};

export default NewQuote
