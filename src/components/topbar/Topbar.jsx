import React from 'react'
import { MdPerson, MdMail } from 'react-icons/md'
import './topbar.scss'

export default function Topbar({ menuOpen, setMenuOpen }) {
  return (
    <div className={'topbar ' + (menuOpen && 'active')}>
      <div className="wrapper">
        <div className="left">
          <a href="#intro" className="logo">DeV.</a>
          <div className="itemContainer">
            <MdPerson className="icon" />
            <span>+91 9047324000</span>
          </div>
          <div className="itemContainer">
            <MdMail className="icon" />
            <span>prabhukrishnaofficial@gmail.com</span>
          </div>
        </div>
        <div className="right">
          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span className="line1"></span>
            <span className="line2"></span>
            <span className="line3"></span>
          </div>
        </div>
      </div>
    </div>
  )
}