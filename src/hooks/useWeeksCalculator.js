import { useState, useEffect } from 'react'
import { 
  calculateWeeksLived, 
  getWeekDateRange, 
  getCurrentWeekNumber, 
  isWeekPast, 
  isCurrentWeek,
  getLifeStage
} from '../utils/dateUtils'

/**
 * 周数计算自定义Hook
 * @param {string|Date} birthDate - 出生日期
 * @returns {Object} 包含周数相关计算结果和工具函数的对象
 */
const useWeeksCalculator = (birthDate) => {
  const [weeksLived, setWeeksLived] = useState(0)
  const [currentWeek, setCurrentWeek] = useState(0)
  const [totalWeeks] = useState(4000)

  // 当出生日期变化时重新计算周数
  useEffect(() => {
    if (birthDate) {
      const lived = calculateWeeksLived(birthDate)
      const current = getCurrentWeekNumber(birthDate)
      setWeeksLived(lived)
      setCurrentWeek(current)
    } else {
      setWeeksLived(0)
      setCurrentWeek(0)
    }
  }, [birthDate])

  // 获取周数占比
  const getWeeksPercentage = () => {
    return ((weeksLived / totalWeeks) * 100).toFixed(1)
  }

  // 获取剩余周数
  const getWeeksRemaining = () => {
    return Math.max(0, totalWeeks - weeksLived)
  }

  // 获取周数状态
  const getWeekStatus = (weekNumber) => {
    if (!birthDate) return 'future'
    
    if (isCurrentWeek(birthDate, weekNumber)) {
      return 'current'
    } else if (isWeekPast(birthDate, weekNumber)) {
      return 'past'
    } else {
      return 'future'
    }
  }

  // 获取周数信息
  const getWeekInfo = (weekNumber) => {
    const dateRange = getWeekDateRange(birthDate, weekNumber)
    const lifeStage = getLifeStage(weekNumber)
    const status = getWeekStatus(weekNumber)
    
    return {
      weekNumber,
      dateRange,
      lifeStage,
      status
    }
  }

  return {
    weeksLived,
    currentWeek,
    totalWeeks,
    weeksPercentage: getWeeksPercentage(),
    weeksRemaining: getWeeksRemaining(),
    getWeekDateRange: (weekNumber) => getWeekDateRange(birthDate, weekNumber),
    getWeekStatus,
    getWeekInfo,
    getLifeStage
  }
}

export default useWeeksCalculator