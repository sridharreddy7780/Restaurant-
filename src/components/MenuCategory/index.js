'use client'

import './MenuCategory.css'

const MenuCategory = props => {
  const {tabDetails, displayCategory, isActive} = props
  const {tabId, name} = tabDetails
  const appItemsDisplay = () => {
    displayCategory(tabId)
  }

  const activeTabBtnClassName = isActive ? 'active-tab-btn' : ''

  return (
    <li className="list-styles">
      <button
        className={`button ${activeTabBtnClassName}`}
        type="button"
        onClick={appItemsDisplay}
      >
        {name}
      </button>
    </li>
  )
}

export default MenuCategory
