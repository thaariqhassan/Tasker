import React from 'react'
import CatagoryNav from '../tools/CatagoryNav'
import DateSelect from '../tools/DateSelect'

function Dashboard() {
  return (
    <div>
    <div>
      <div className='heading'>Dashboard</div>
      <button className='add-task'>Add Task</button>
    </div>
    <CatagoryNav/>
    <DateSelect/>
    </div>
  )
}

export default Dashboard