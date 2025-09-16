import "./App.css";
import {useState,useEffect} from 'react'
import QuoteCard from "./components/QuoteCard/QuoteCard";

const App = () => {
  // step 1 :- Get Quotes from API , which is 30 quotes array , store it ;
  const [quotesArr,setQuotesArr] = useState([])
  const [currentQuote , setCurrentQuote] = useState("")
  const [quotesHeading,setQuotesHeading] = useState(false)
  const [loadingBolean , setLaodingBolean] = useState(true)

useEffect(()=>{
  const fetchQuotes = async ()=>{
    let Quotes = await fetch("https://dummyjson.com/quotes")
      .then((response) => response.json())
      .then((data) => {
        setQuotesArr(data.quotes)
      })
      .catch((err) => {console.log("Error:", err)
        return err;
      });
  }
fetchQuotes();
},[])
  

  // step 2 :- get random quotes from quotesArr(array)

  const giveRandomQuotes = ()=>{
    if(quotesArr.length == 0) return {quotes:"No Quotes Available"}
     const pickRandomIndex = Math.floor(Math.random()*quotesArr.length)
     return quotesArr[pickRandomIndex];
  }
  // step 3 :- get quotes on click of button "Get Quote"

  const handleClick = ()=>{
     let Quote = giveRandomQuotes();
     setCurrentQuote(Quote.quote)
     setQuotesHeading(true)
     setLaodingBolean(false)
     console.log(currentQuote)

  }
  // step 4 :- show Quotes on Screen
  return (
    <>
      <div className="container">
        <QuoteCard handleClick={handleClick} quote={currentQuote} quotesHeading={quotesHeading} loadingBolean={loadingBolean}/>
      </div>
    </>
  );
};

export default App;
