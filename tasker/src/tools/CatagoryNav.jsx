import React from 'react'
import '../ToolStyles/CatagoryNav.css'
function CatagoryNav() {
  return (
    <div className='catagory-box'>
      <button className='all-button'>All</button>
      <button className='today-button'>Today</button>
      <button className='week-button'>This Week</button>
      <button className='month-button'>This Month</button>
    </div>
  )
}

export default CatagoryNav