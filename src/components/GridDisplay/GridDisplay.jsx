import React, { useState } from 'react'
import useWeeksCalculator from '../../hooks/useWeeksCalculator'
import './GridDisplay.scss'

const GridDisplay = ({ birthDate, milestones }) => {
  const { getWeekInfo, getWeekStatus } = useWeeksCalculator(birthDate)
  const [hoveredWeek, setHoveredWeek] = useState(null)
  const [hoveredPosition, setHoveredPosition] = useState({ x: 0, y: 0 })
  
  // 总周数和网格尺寸（64列，63行，共4032个格子，接近4000）
  const totalWeeks = 4000
  const columns = 64
  const rows = Math.ceil(totalWeeks / columns)
  
  // 生成所有周数格子
  const generateWeeks = () => {
    const weeks = []
    for (let i = 0; i < totalWeeks; i++) {
      weeks.push(i)
    }
    return weeks
  }
  
  const weeks = generateWeeks()
  
  // 获取格子的CSS类名
  const getWeekClass = (weekNumber) => {
    const status = getWeekStatus(weekNumber)
    const info = getWeekInfo(weekNumber)
    const hasMilestone = milestones.some(milestone => milestone.weekNumber === weekNumber)
    
    return [
      'week-grid__cell',
      `week-grid__cell--${status}`,
      `week-grid__cell--stage-${info.lifeStage.stage}`,
      hasMilestone && 'week-grid__cell--has-milestone'
    ].filter(Boolean).join(' ')
  }
  
  // 处理鼠标悬停事件
  const handleMouseEnter = (weekNumber, event) => {
    const rect = event.target.getBoundingClientRect()
    setHoveredWeek(weekNumber)
    setHoveredPosition({
      x: rect.right + 10,
      y: rect.top
    })
  }
  
  const handleMouseLeave = () => {
    setHoveredWeek(null)
  }
  
  // 渲染周数信息提示框
  const renderWeekTooltip = () => {
    if (!hoveredWeek || !birthDate) return null
    
    const info = getWeekInfo(hoveredWeek)
    const weekMilestones = milestones.filter(milestone => milestone.weekNumber === hoveredWeek)
    
    return (
      <div 
        className="week-grid__tooltip"
        style={{
          left: `${hoveredPosition.x}px`,
          top: `${hoveredPosition.y}px`
        }}
      >
        <div className="week-grid__tooltip-header">
          <h4>第 {hoveredWeek + 1} 周</h4>
          <span className="week-grid__stage-badge stage-{info.lifeStage.stage}">
            {info.lifeStage.name}
          </span>
        </div>
        <p className="week-grid__date-range">
          {info.dateRange.startFormatted} 至 {info.dateRange.endFormatted}
        </p>
        <p className="week-grid__stage-desc">
          {info.lifeStage.ageRange} | {info.lifeStage.description}
        </p>
        {weekMilestones.length > 0 && (
          <div className="week-grid__milestones">
            <h5>里程碑事件：</h5>
            <ul>
              {weekMilestones.map(milestone => (
                <li key={milestone.id} className="week-grid__milestone-item">
                  <span className={`milestone-category category-${milestone.category}`}></span>
                  {milestone.description}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
  
  return (
    <div className="week-grid-container">
      <h2 className="week-grid-title">人生4000周</h2>
      <div className="week-grid">
        {weeks.map((weekNumber) => {
          const info = getWeekInfo(weekNumber)
          const hasMilestone = milestones.some(milestone => milestone.weekNumber === weekNumber)
          
          return (
            <div
              key={weekNumber}
              className={getWeekClass(weekNumber)}
              onMouseEnter={(e) => handleMouseEnter(weekNumber, e)}
              onMouseLeave={handleMouseLeave}
              data-week={weekNumber + 1}
              data-stage={info.lifeStage.stage}
            >
              {hasMilestone && <div className="milestone-indicator"></div>}
            </div>
          )
        })}
      </div>
      {renderWeekTooltip()}
      <div className="week-grid-legend">
        <div className="legend-item">
          <div className="legend-color past"></div>
          <span>已度过</span>
        </div>
        <div className="legend-item">
          <div className="legend-color current"></div>
          <span>当前周</span>
        </div>
        <div className="legend-item">
          <div className="legend-color future"></div>
          <span>未来</span>
        </div>
        <div className="legend-item">
          <div className="legend-color milestone"></div>
          <span>里程碑</span>
        </div>
      </div>
      <div className="life-stages">
        <div className="life-stage stage-1">
          <h3>0-19岁</h3>
          <p>长大——长身体、学说话、考大学</p>
          <span className="stage-percentage">25%</span>
        </div>
        <div className="life-stage stage-2">
          <h3>19-48岁</h3>
          <p>立业——找工作、结婚、生娃、升职</p>
          <span className="stage-percentage">37.5%</span>
        </div>
        <div className="life-stage stage-3">
          <h3>48-77岁</h3>
          <p>收获——孩子离家、退休、带孙子</p>
          <span className="stage-percentage">37.5%</span>
        </div>
      </div>
    </div>
  )
}

export default GridDisplay