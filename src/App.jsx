import React from 'react'
import Header from './components/Header/Header'
import GridDisplay from './components/GridDisplay/GridDisplay'
import StatsDisplay from './components/StatsDisplay/StatsDisplay'
import QuoteDisplay from './components/QuoteDisplay/QuoteDisplay'
import MilestoneManager from './components/MilestoneManager/MilestoneManager'
import useLocalStorage from './hooks/useLocalStorage'
import './App.scss'

function App() {
  // 使用本地存储管理出生日期和里程碑事件
  const [birthDate, setBirthDate] = useLocalStorage('birthDate', null)
  const [milestones, setMilestones, exportMilestones] = useLocalStorage('milestones', [])

  return (
    <div className="app">
      <Header onBirthDateChange={setBirthDate} birthDate={birthDate} />
      <div className="app__content">
        <StatsDisplay birthDate={birthDate} />
        <GridDisplay birthDate={birthDate} milestones={milestones} />
        <MilestoneManager 
          milestones={milestones} 
          setMilestones={setMilestones} 
          birthDate={birthDate} 
        />
        <QuoteDisplay />
        
        {/* 数据导出按钮 */}
        {birthDate && milestones.length > 0 && (
          <div className="app__export">
            <button 
              onClick={exportMilestones} 
              className="app__export-button"
            >
              导出里程碑数据
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default App