import React from 'react'
import '../PageStyles/Dashboard.css'
import CatagoryNav from '../tools/CatagoryNav'
import DateSelect from '../tools/DateSelect'

function Dashboard() {
  return (
    <div className='dashboard-page'>
    <div className='top-layer'>
      <div className='dashboard-heading'>Dashboard</div>
      <button className='dashboard-add-task'>Add Task</button>
    </div>
    <CatagoryNav/>
    <DateSelect/>
    </div>
  )
}

export default Dashboard