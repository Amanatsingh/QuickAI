import React from 'react'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div>
      <h1>Layout</h1>
       <Outlet />              {/*// Renders the matched child route component */}
    </div>
    
  )
}

export default Layout