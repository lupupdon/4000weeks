import React, { useState } from 'react'
import './Header.scss'

const Header = ({ onBirthDateChange, birthDate }) => {
  const [inputDate, setInputDate] = useState(birthDate || '')
  
  // 处理日期输入变化
  const handleDateChange = (e) => {
    const date = e.target.value
    setInputDate(date)
  }
  
  // 确认出生日期
  const handleConfirmDate = () => {
    if (inputDate) {
      onBirthDateChange(inputDate)
    }
  }
  
  // 重置出生日期
  const handleResetDate = () => {
    setInputDate('')
    onBirthDateChange(null)
  }
  
  return (
    <header className="header">
      <div className="header__content">
        <h1 className="header__title">人生4000周</h1>
        <p className="header__subtitle">可视化你的人生旅程，珍惜每一周的时光</p>
        
        <div className="header__date-input">
          <label htmlFor="birth-date" className="header__label">
            请输入你的出生日期：
          </label>
          <div className="header__input-group">
            <input
              type="date"
              id="birth-date"
              value={inputDate}
              onChange={handleDateChange}
              className="header__input"
              max={new Date().toISOString().split('T')[0]}
            />
            <button
              onClick={handleConfirmDate}
              className="header__button header__button--primary"
              disabled={!inputDate}
            >
              确认
            </button>
            <button
              onClick={handleResetDate}
              className="header__button header__button--secondary"
              disabled={!birthDate}
            >
              重置
            </button>
          </div>
        </div>
        
        {birthDate && (
          <div className="header__info">
            <p>你已输入出生日期：<strong>{new Date(birthDate).toLocaleDateString('zh-CN')}</strong></p>
            <p>向下滚动查看你的人生周数网格</p>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header