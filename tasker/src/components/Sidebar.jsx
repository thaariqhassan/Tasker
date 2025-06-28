import React from 'react'
import '../compStyles/Sidebar.css'
import { Link, NavLink } from 'react-router'

function Sidebar({children}) {
  const pages = [
    {
      name : "DashBoard",
      icon : <i className="material-icons">dashboard</i>,
      path : "/"
    },
    {
      name : "Completed",
      icon : <i className="material-icons">check_circle</i>,
      path : "/completed"
    },
    {
      name : "Calender",
      icon : <i className="material-icons">calendar_month</i>,
      path : "/calender"
    },
    {
      name : "Help",
      icon : <i className="material-icons">help</i>,
      path : "/help"
    }

  ];

  return (
    <div className='outer-grid'>
    <div className='sidebar-container'>
      <div className='user-details-container'>
        <img alt='this profile pic'/>
        <div>Name</div>
        <div>mail id</div>
      </div>
      <div className='nav-container'>
          {pages.map((element,index) =>{
            return(
              <Link to={element.path} key={index} className='navlink'>
                <div>{element.icon}</div>
                <div className='nav-element-name'>{element.name}</div>
              </Link>
            )
          })}
      </div>
      <div><i className="material-icons">logout</i>Logout</div>
    </div>
    <div>{children}</div>
    </div>
  )
}

export default Sidebar;