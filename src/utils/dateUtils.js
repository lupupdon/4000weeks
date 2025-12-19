import dayjs from 'dayjs'
import weekOfYear from 'dayjs/plugin/weekOfYear'
import isoWeek from 'dayjs/plugin/isoWeek'

// 扩展Day.js插件
dayjs.extend(weekOfYear)
dayjs.extend(isoWeek)

/**
 * 计算从出生日期到当前日期的周数
 * @param {string|Date} birthDate - 出生日期
 * @returns {number} 已度过的周数
 */
export const calculateWeeksLived = (birthDate) => {
  if (!birthDate) return 0
  
  const birth = dayjs(birthDate)
  const now = dayjs()
  const diffInWeeks = now.diff(birth, 'week')
  
  return Math.max(0, diffInWeeks)
}

/**
 * 获取指定周数的日期范围
 * @param {string|Date} birthDate - 出生日期
 * @param {number} weekNumber - 周数（从0开始）
 * @returns {Object} 包含开始日期和结束日期的对象
 */
export const getWeekDateRange = (birthDate, weekNumber) => {
  if (!birthDate) return null
  
  const birth = dayjs(birthDate)
  const startOfWeek = birth.add(weekNumber, 'week').startOf('isoWeek')
  const endOfWeek = startOfWeek.endOf('isoWeek')
  
  return {
    start: startOfWeek.format('YYYY-MM-DD'),
    end: endOfWeek.format('YYYY-MM-DD'),
    startFormatted: startOfWeek.format('YYYY年MM月DD日'),
    endFormatted: endOfWeek.format('YYYY年MM月DD日')
  }
}

/**
 * 获取当前周的周数
 * @param {string|Date} birthDate - 出生日期
 * @returns {number} 当前周数
 */
export const getCurrentWeekNumber = (birthDate) => {
  return calculateWeeksLived(birthDate)
}

/**
 * 判断指定周数是否已度过
 * @param {string|Date} birthDate - 出生日期
 * @param {number} weekNumber - 周数
 * @returns {boolean} 是否已度过
 */
export const isWeekPast = (birthDate, weekNumber) => {
  const weeksLived = calculateWeeksLived(birthDate)
  return weekNumber < weeksLived
}

/**
 * 判断指定周数是否为当前周
 * @param {string|Date} birthDate - 出生日期
 * @param {number} weekNumber - 周数
 * @returns {boolean} 是否为当前周
 */
export const isCurrentWeek = (birthDate, weekNumber) => {
  const weeksLived = calculateWeeksLived(birthDate)
  return weekNumber === weeksLived
}

/**
 * 获取指定周数对应的生命周期阶段
 * @param {number} weekNumber - 周数
 * @returns {Object} 包含阶段名称、描述和占比的对象
 */
export const getLifeStage = (weekNumber) => {
  if (weekNumber < 1000) {
    return {
      name: '长大',
      description: '长身体、学说话、考大学',
      percentage: 25,
      ageRange: '0-19岁',
      stage: 1
    }
  } else if (weekNumber < 2500) {
    return {
      name: '立业',
      description: '找工作、结婚、生娃、升职',
      percentage: 37.5,
      ageRange: '19-48岁',
      stage: 2
    }
  } else {
    return {
      name: '收获',
      description: '孩子离家、退休、带孙子',
      percentage: 37.5,
      ageRange: '48-77岁',
      stage: 3
    }
  }
}

/**
 * 格式化日期为友好格式
 * @param {string|Date} date - 日期
 * @returns {string} 格式化后的日期字符串
 */
export const formatDate = (date) => {
  return dayjs(date).format('YYYY年MM月DD日')
}

/**
 * 获取当前日期
 * @returns {string} 当前日期字符串（YYYY-MM-DD）
 */
export const getCurrentDate = () => {
  return dayjs().format('YYYY-MM-DD')
}

/**
 * 计算两个日期之间的周数差
 * @param {string|Date} startDate - 开始日期
 * @param {string|Date} endDate - 结束日期
 * @returns {number} 周数差
 */
export const getWeeksBetween = (startDate, endDate) => {
  const start = dayjs(startDate)
  const end = dayjs(endDate)
  return end.diff(start, 'week')
}