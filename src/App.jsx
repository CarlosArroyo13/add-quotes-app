import Footer from './components/Footer';
import Header from './components/Header';
import NewQuote from './components/NewQuote';
import Card from './components/Card';
import SelectedQuote from './components/SelectedQuote';

import './App.css';

import data from './data.json';
import Quote from './components/Quote';
import { useState, useEffect} from 'react';

function App() {
  const [selectedQuote, setSelectedQuote] = useState(null)

  const [quote, setQuote] = useState(() => {
    const saved = localStorage.getItem("quotes");
    return saved ? JSON.parse(saved) : data;
  })

  const [newQuote, setNewQuote] = useState("");
  const [newAuthor, setNewAuthor] = useState("");

  const addQuote = () => {
    if(newQuote.trim() === "") return

    const newItem = {
      id: quote.length + 1,
      quote: newQuote,
      author: newAuthor || "Autor desconocido"
    }

    setQuote([newItem, ...quote])

    setNewQuote("")
    setNewAuthor("")
  }

  const deleteQuote = (id) => {
    setQuote(quote.filter(item => item.id !== id));

    if (selectedQuote && selectedQuote.id === id) {
      setSelectedQuote(null);
    }
  }

  useEffect(() => {
  localStorage.setItem("quotes", JSON.stringify(quote));
  }, [quote])

    return (
        <>
            <Header />
            <NewQuote
              quote={newQuote}
              author={newAuthor}
              onQuoteChange={setNewQuote}
              onAuthorChange={setNewAuthor}
              onAdd={addQuote}
            />
            <SelectedQuote selectedQuote={selectedQuote}/>
            <main>
              <div className="quotes-grid">
                {quote.map((item, index) => (
                  <Card
                    key={index}
                    onDelete={() => deleteQuote(item.id)}
                    onClick={()=>setSelectedQuote(item)}
                  >
                    <Quote quote={item.quote} author={item.author} />
                  </Card>
                ))}
              </div>
            </main>
            <Footer text="Mi App de quotes!" />
        </>
    );
}

export default App;
