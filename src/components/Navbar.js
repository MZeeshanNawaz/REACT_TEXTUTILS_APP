import React from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom';


export default function Navbar(props) {
  return (
    <div className="container-fluid mx-0 px-0">

    <div className="row mx-0 px-0">
      <div className="col mx-0 px-0">
        <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode} px-0`}>

          <Link to="/" className="navbar-brand">{props.title}</Link>
          <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#mynav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mynav">
            <ul className="navbar-nav me-auto px-0">
              <li className="nav-item">
                <Link to="/" className="nav-link">Home</Link>
              </li>
              <li className="nav-item">
                <Link to="/about" className="nav-link">{props.AboutText}</Link>
              </li>
            </ul>
            <form action="" className="d-flex">
              <input type="search" className="form-control mx-2" id='search' placeholder="Search..."/>
              <button className="btn btn-outline-primary mx-2" id='submit' type="submit">Search</button>
            </form>
             <div className="d-flex">
              <div className="bg-primary rounded mx-2" onClick={()=>{props.changeColor('primary')}} style={{height:'30px', width: '30px', border: '3px solid black', cursor:'pointer'}}></div>
            </div>
            <div className="d-flex">
              <div className="bg-warning rounded mx-2" onClick={()=>{props.changeColor('warning')}} style={{height:'30px',width:'30px', border: '3px solid black',cursor:'pointer'}}></div>
            </div>
            <div className="d-flex">
              <div className="bg-danger rounded mx-2" onClick={()=>{props.changeColor('danger')}} style={{height:'30px',width:'30px', border: '3px solid black',cursor:'pointer'}}></div>
            </div>
            <div className="d-flex">
              <div className="bg-success rounded mx-2" onClick={()=>{props.changeColor('success')}} style={{height:'30px',width:'30px', border: '3px solid black',cursor:'pointer'}}></div>
            </div>
                <div className={`form-check form-switch text-${props.mode==='light'?'dark':'light'}`}>
                <input className="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDefault" onClick={()=>{props.toggleMode('null')}}/>
                <label className="form-check-label" htmlFor="flexSwitchCheckDefault"><b>Enable dark mode</b></label>
                </div>
          </div>      
         </nav>
      </div>
    </div>
  </div>
  )
}

Navbar.propTypes = {title: PropTypes.string.isRequired, AboutText: PropTypes.string.isRequired}
Navbar.defaultProps=
{
  title: "set title",
  AboutText:"Set AboutText"
}