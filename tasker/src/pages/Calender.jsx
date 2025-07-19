import React from 'react'
import '../PageStyles/Calender.css'
import CalenderDates from '../tools/CalenderDates'

function Calender() {

  return (
    <div className='calender-page'>
      <div className='month-details'>
          <div><i className="material-icons">arrow_back_ios</i></div>
          <div className='month-title'>July 2025</div>
          <div><i className="material-icons">arrow_forward_ios</i></div> 
      </div>
      
      <div className='Week-details'>
          <div>Mon</div>
          <div>Tue</div>
          <div>Wed</div>
          <div>Thur</div>
          <div>Fri</div>
          <div>Sat</div>
          <div>Sun</div>
      </div>
      
      <CalenderDates/>

      
    </div>
  )
}

export default Calender