import React from 'react'
import useWeeksCalculator from '../../hooks/useWeeksCalculator'
import './StatsDisplay.scss'

const StatsDisplay = ({ birthDate }) => {
  const {
    weeksLived,
    totalWeeks,
    weeksPercentage,
    weeksRemaining
  } = useWeeksCalculator(birthDate)
  
  // 如果没有输入出生日期，显示提示信息
  if (!birthDate) {
    return (
      <div className="stats-display stats-display--empty">
        <p>请在页面顶部输入你的出生日期，查看详细统计信息</p>
      </div>
    )
  }
  
  return (
    <div className="stats-display">
      <h2 className="stats-display__title">你的人生统计</h2>
      
      <div className="stats-display__grid">
        {/* 已度过周数 */}
        <div className="stats-card">
          <div className="stats-card__icon stats-card__icon--lived">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
          <div className="stats-card__content">
            <h3 className="stats-card__title">已度过周数</h3>
            <p className="stats-card__value stats-card__value--large">{weeksLived}</p>
            <p className="stats-card__description">周</p>
          </div>
        </div>
        
        {/* 剩余周数 */}
        <div className="stats-card">
          <div className="stats-card__icon stats-card__icon--remaining">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
          </div>
          <div className="stats-card__content">
            <h3 className="stats-card__title">剩余周数</h3>
            <p className="stats-card__value stats-card__value--large">{weeksRemaining}</p>
            <p className="stats-card__description">周</p>
          </div>
        </div>
        
        {/* 人生进度 */}
        <div className="stats-card">
          <div className="stats-card__icon stats-card__icon--progress">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
            </svg>
          </div>
          <div className="stats-card__content">
            <h3 className="stats-card__title">人生进度</h3>
            <div className="stats-card__progress">
              <div 
                className="stats-card__progress-bar" 
                style={{ width: `${weeksPercentage}%` }}
              ></div>
            </div>
            <p className="stats-card__value">{weeksPercentage}%</p>
          </div>
        </div>
        

      </div>
      
      {/* 时间提醒 */}
      <div className="stats-display__reminder">
        <div className="stats-display__reminder-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <bell></bell>
          </svg>
        </div>
        <p className="stats-display__reminder-text">
          人生只有约4000周，珍惜当下，过好每一天！
        </p>
      </div>
    </div>
  )
}

// SVG bell icon component
const bell = () => (
  <>
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
  </>
)

export default StatsDisplay