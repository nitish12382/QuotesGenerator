import "./QuoteCard.css";
import {useState,useEffect} from 'react'
import Loading from "../Loading/Loading";

const QuoteCard = ({handleClick,quote,quotesHeading,loadingBolean}) => {
  const [headings,setHeadings] = useState("Click on Button")
  
  const [showLoading , setShowLoading] = useState(null)
  useEffect(()=>{
    quotesHeading && setHeadings("Quotes")
    if(loadingBolean){
      setShowLoading(<Loading/>)
    }else{
      setShowLoading(null)
    }
  },[quotesHeading,loadingBolean])

  
  return (
    <div className="quote__card--container">
      <h3 className="quote__card--heading">{headings}</h3>
      <p className="quote__card--quote">
        {quote}
      </p>
      <div className="quote__card--line">
       {showLoading}
      </div>
      <button className="quote__card--btn" onClick={handleClick}>get quote</button>
    </div>
  );
};

export default QuoteCard;
