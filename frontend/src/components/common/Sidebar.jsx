import React, { useContext } from 'react'
import AuthContext from '../backend/context/AuthContext'
import { Link } from 'react-router-dom'


const Sidebar = () => {
    const {logout} = useContext(AuthContext)
  return (
    <div className='card shadow border-0'>
        <div className='card-body p-4 sidebar'>
            <h4>SideBar</h4>
            <ul>
                <li><Link to="/admin/dashboard">Dashboard</Link></li>
                <li><Link to="/admin/services">Services</Link></li>
                <li><Link href="/admin/projects">Projects</Link></li>
                <li><Link href="/admin/articles">Articles</Link></li>
                <li><Link href="/admin/testimonials">Testimonials</Link></li>
                <li><Link href="/admin/members">Members</Link></li>
                <li>
                    <button className='btn btn-primary mt-4' onClick={logout}>Logout</button>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default Sidebar