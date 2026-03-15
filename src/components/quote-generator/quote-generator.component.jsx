import { Fragment, useEffect, useState } from "react";
import styles from "./quote-generator.module.css"

const QuoteGenerator = () => {
    const [quote, setQuote] = useState("");
    const [author, setAuthor] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchQuote = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await fetch("https://dummyjson.com/quotes/random");

            if (!response.ok) {
                throw new Error("Failed to fetch quote");
            }

            const data = await response.json();
            setQuote(data.quote);
            setAuthor(data.author);
        } catch (err) {
            setError("Something went wrong. Try again.");
            console.error(err);
        }

        setLoading(false);
    };

    useEffect(() => {
        fetchQuote();
    }, []);


    return (
        <div className={styles.quoteGenerator}>
            <h2>Quote Generator</h2>
            <p>"{quote}"</p>
            <p>- {author}</p>

            {error && <p>{error}</p>}

            <button onClick={fetchQuote} disabled={loading}>
                New Quote
            </button>
        </div>
    )
}

export default QuoteGenerator;