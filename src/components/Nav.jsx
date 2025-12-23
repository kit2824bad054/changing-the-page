import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <nav>
        <Link to={'/'}><p>Home</p></Link>
        <Link to={'/about'}><p>About</p></Link>
        

      
    </nav>
  )
}
export default Nav