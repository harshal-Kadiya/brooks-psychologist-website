import React from 'react'
import logo from '../img/logo.png'

function Home() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark position-sticky top-0">
  <div className="container">

    {/* Logo */}
    <a className="navbar-brand" href="#">
      <img src={logo} alt="Logo" height="45" />
    </a>

    {/* Toggle Button */}
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mynavbar"
      aria-controls="mynavbar"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu */}
    <div className="collapse navbar-collapse" id="mynavbar">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0 text-center">

        <li className="nav-item">
          <a className="nav-link" href="#about">About Me</a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#service">My Services</a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#testimonials">Testimonials</a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#charges">Charges</a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#appointment">Appointment</a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#contact">Contact</a>
        </li>

      </ul>
    </div>

  </div>
</nav>

      <div className="bg">
        <div className="bglg d-flex align-items-center">

          <div className="col-11 col-md-9 mx-auto pt-5 text-center text-md-start">
            <h1 className="display-4 display-md-3 fw-bold text-light mt-5">I Am</h1>
            <h1 className="display-4 display-md-3 fw-bold text-light">Dr. Brooks</h1>

            <p className="text-light fs-5">MD (Psychology)</p>

            <div className="line mt-3 mx-auto mx-md-0"></div>

            <span className="text-light d-block fs13 mt-3">
              Nullam rutrum mi dis lobortis lacinia, atque ab perferendis.
            </span>
            <span className="text-light d-block fs13">
              laboriosam aliquid vestibu.
            </span>

            <button className="btn1 mt-4">KNOW MORE</button>
          </div>

        </div>
      </div>
    </>
  )
}

export default Home
