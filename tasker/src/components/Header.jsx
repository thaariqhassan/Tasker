import React from 'react'
import '../compStyles/Header.css'

function Header() {
  return (
    <div className='headerbar'>
      <div className='appname'>Tasker</div>
      <div className='search-container'>
        <input type='search' placeholder='Search Task' className='search-bar'/>
        <button className='submit'><i className="material-icons">search</i></button>
      </div>
      <div className='date'>
        26th June 2025
      </div>
    </div>
  )
}

export default Header;