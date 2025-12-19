import React, { useState, useEffect } from 'react'
import { getRandomQuote } from '../../utils/quoteData'
import './QuoteDisplay.scss'

const QuoteDisplay = () => {
  const [quote, setQuote] = useState(null)
  
  // 初始加载和定期更新名言
  useEffect(() => {
    // 初始加载
    updateQuote()
    
    // 每5分钟更新一次名言
    const interval = setInterval(updateQuote, 5 * 60 * 1000)
    
    return () => clearInterval(interval)
  }, [])
  
  // 更新名言
  const updateQuote = () => {
    setQuote(getRandomQuote())
  }
  
  if (!quote) return null
  
  return (
    <div className="quote-display">
      <div className="quote-display__content">
        <div className="quote-display__quote">
          <svg className="quote-display__quote-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
          </svg>
          <p className="quote-display__text">{quote.text}</p>
        </div>
        <p className="quote-display__author">— {quote.author}</p>
      </div>
      <button 
        className="quote-display__refresh"
        onClick={updateQuote}
        aria-label="刷新名言"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 4 23 10 17 10"></polyline>
          <polyline points="1 20 1 14 7 14"></polyline>
          <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
        </svg>
      </button>
    </div>
  )
}

export default QuoteDisplay