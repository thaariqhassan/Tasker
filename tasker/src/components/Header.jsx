import React from 'react'
import '../compStyles/Header.css'

function Header() {
  const today = new Date();
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const week = ["Tue","Wed","Thur","Fri","Sat","Sun","Mon"];

  return (
    <div className='headerbar'>
      <div className='appname'>Tasker</div>
      <div className='search-container'>
        <input type='search' placeholder='Search Task' className='search-bar'/>
        <button className='submit'><i className="material-icons">search</i></button>
      </div>
      <div className='date'>
        {today.getDate()} {months[today.getMonth()]} {today.getFullYear()} <br/> <pre>  ({week[today.getDay()]})</pre>
      </div>
    </div>
  )
}

export default Header;