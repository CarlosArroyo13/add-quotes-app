import PropTypes from "prop-types";

export default function SelectedQuote({ selectedQuote }) {
  return (
    <section style={{ textAlign: "center", marginTop: "40px" }}>
      {selectedQuote ? (
        <>
          <h2 style={{ fontSize: "28px", fontWeight: "bold" }}>
            {selectedQuote.quote}
          </h2>
          <p style={{ marginTop: "10px", fontSize: "18px", opacity: 0.8 }}>
            {selectedQuote.author}
          </p>
        </>
      ) : (
        <h3 style={{ opacity: 0.5 }}>Seleccione una quote</h3>
      )}
    </section>
  );
}

SelectedQuote.propTypes = {
  selectedQuote: PropTypes.shape({
    id: PropTypes.number,
    quote: PropTypes.string,
    author: PropTypes.string,
  }),
};
