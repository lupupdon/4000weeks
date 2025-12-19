import React, { useState } from 'react'
import useWeeksCalculator from '../../hooks/useWeeksCalculator'
import { formatDate } from '../../utils/dateUtils'
import './MilestoneManager.scss'

const MilestoneManager = ({ milestones, setMilestones, birthDate }) => {
  const { getWeekDateRange } = useWeeksCalculator(birthDate)
  
  // 事件分类选项
  const categories = [
    { value: 'family', label: '家庭', color: '#10b981' },
    { value: 'career', label: '事业', color: '#3b82f6' },
    { value: 'health', label: '健康', color: '#f59e0b' },
    { value: 'education', label: '教育', color: '#8b5cf6' },
    { value: 'other', label: '其他', color: '#6b7280' }
  ]
  
  // 表单状态
  const [formData, setFormData] = useState({
    weekNumber: 0,
    description: '',
    category: 'family',
    date: new Date().toISOString().split('T')[0]
  })
  
  // 编辑状态
  const [editingId, setEditingId] = useState(null)
  
  // 处理表单输入变化
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }
  
  // 处理周数输入变化
  const handleWeekChange = (e) => {
    const weekNumber = parseInt(e.target.value) - 1 // 转换为从0开始的索引
    setFormData(prev => ({
      ...prev,
      weekNumber: Math.max(0, Math.min(3999, weekNumber))
    }))
  }
  
  // 添加或更新里程碑事件
  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.description.trim() || !birthDate) return
    
    const milestone = {
      id: editingId || Date.now().toString(),
      weekNumber: formData.weekNumber,
      description: formData.description.trim(),
      category: formData.category,
      date: formData.date
    }
    
    if (editingId) {
      // 更新现有事件
      setMilestones(prev => 
        prev.map(item => item.id === editingId ? milestone : item)
      )
      setEditingId(null)
    } else {
      // 添加新事件
      setMilestones(prev => [...prev, milestone])
    }
    
    // 重置表单
    resetForm()
  }
  
  // 重置表单
  const resetForm = () => {
    setFormData({
      weekNumber: 0,
      description: '',
      category: 'family',
      date: new Date().toISOString().split('T')[0]
    })
    setEditingId(null)
  }
  
  // 编辑事件
  const handleEdit = (milestone) => {
    setFormData({
      weekNumber: milestone.weekNumber,
      description: milestone.description,
      category: milestone.category,
      date: milestone.date
    })
    setEditingId(milestone.id)
    
    // 滚动到表单顶部
    document.querySelector('.milestone-manager__form').scrollIntoView({ behavior: 'smooth' })
  }
  
  // 删除事件
  const handleDelete = (id) => {
    if (window.confirm('确定要删除这个里程碑事件吗？')) {
      setMilestones(prev => prev.filter(item => item.id !== id))
    }
  }
  
  // 获取周数的显示信息
  const getWeekDisplayInfo = (weekNumber) => {
    const dateRange = getWeekDateRange(weekNumber)
    return dateRange ? `${dateRange.startFormatted} 至 ${dateRange.endFormatted}` : ''
  }
  
  // 如果没有输入出生日期，显示提示信息
  if (!birthDate) {
    return (
      <div className="milestone-manager milestone-manager--empty">
        <p>请在页面顶部输入你的出生日期，开始添加你的人生里程碑</p>
      </div>
    )
  }
  
  return (
    <div className="milestone-manager">
      <h2 className="milestone-manager__title">
        {editingId ? '编辑里程碑事件' : '添加里程碑事件'}
      </h2>
      
      {/* 里程碑事件表单 */}
      <form className="milestone-manager__form" onSubmit={handleSubmit}>
        <div className="milestone-manager__form-group">
          <label htmlFor="week-number" className="milestone-manager__label">
            周数：
          </label>
          <div className="milestone-manager__input-with-unit">
            <input
              type="number"
              id="week-number"
              name="weekNumber"
              value={formData.weekNumber + 1} // 显示为从1开始的周数
              onChange={handleWeekChange}
              min="1"
              max="4000"
              className="milestone-manager__input"
              required
            />
            <span className="milestone-manager__unit">周</span>
          </div>
          <p className="milestone-manager__helper-text">
            对应日期：{getWeekDisplayInfo(formData.weekNumber)}
          </p>
        </div>
        
        <div className="milestone-manager__form-group">
          <label htmlFor="description" className="milestone-manager__label">
            事件描述：
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            className="milestone-manager__textarea"
            rows={3}
            placeholder="例如：大学毕业、结婚、生子等..."
            required
          ></textarea>
        </div>
        
        <div className="milestone-manager__form-row">
          <div className="milestone-manager__form-group milestone-manager__form-group--half">
            <label htmlFor="category" className="milestone-manager__label">
              事件分类：
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="milestone-manager__select"
              required
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
          
          <div className="milestone-manager__form-group milestone-manager__form-group--half">
            <label htmlFor="date" className="milestone-manager__label">
              事件日期：
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              className="milestone-manager__input"
              max={new Date().toISOString().split('T')[0]}
              required
            />
          </div>
        </div>
        
        <div className="milestone-manager__form-actions">
          <button
            type="submit"
            className="milestone-manager__button milestone-manager__button--primary"
          >
            {editingId ? '更新事件' : '添加事件'}
          </button>
          {editingId && (
            <button
              type="button"
              className="milestone-manager__button milestone-manager__button--secondary"
              onClick={resetForm}
            >
              取消编辑
            </button>
          )}
        </div>
      </form>
      
      {/* 里程碑事件列表 */}
      {milestones.length > 0 && (
        <div className="milestone-manager__list-section">
          <h3 className="milestone-manager__list-title">
            我的里程碑事件 ({milestones.length})
          </h3>
          
          <div className="milestone-manager__list">
            {milestones
              .sort((a, b) => b.weekNumber - a.weekNumber) // 按周数倒序排列
              .map(milestone => {
                const category = categories.find(cat => cat.value === milestone.category)
                return (
                  <div key={milestone.id} className="milestone-item">
                    <div className="milestone-item__header">
                      <div className="milestone-item__meta">
                        <span 
                          className="milestone-item__category-badge"
                          style={{ backgroundColor: category.color }}
                        >
                          {category.label}
                        </span>
                        <span className="milestone-item__week">
                          第 {milestone.weekNumber + 1} 周
                        </span>
                        <span className="milestone-item__date">
                          {formatDate(milestone.date)}
                        </span>
                      </div>
                      <div className="milestone-item__actions">
                        <button
                          className="milestone-item__action-button milestone-item__action-button--edit"
                          onClick={() => handleEdit(milestone)}
                          aria-label="编辑事件"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                          </svg>
                        </button>
                        <button
                          className="milestone-item__action-button milestone-item__action-button--delete"
                          onClick={() => handleDelete(milestone.id)}
                          aria-label="删除事件"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            <line x1="10" y1="11" x2="10" y2="17"></line>
                            <line x1="14" y1="11" x2="14" y2="17"></line>
                          </svg>
                        </button>
                      </div>
                    </div>
                    <p className="milestone-item__description">
                      {milestone.description}
                    </p>
                    <p className="milestone-item__date-range">
                      {getWeekDisplayInfo(milestone.weekNumber)}
                    </p>
                  </div>
                )
              })}
          </div>
        </div>
      )}
    </div>
  )
}

export default MilestoneManager