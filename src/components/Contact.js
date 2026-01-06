import React from 'react'

function Contact() {
  return (
    <>
      <div className="container-fluid" id='contact'>

<div className='row'>
  <div className='col-md-1'></div>
  <div className='col-md-3'>
    <div className='bgc h200'>
      <div className='bgi1 h200 align-content-center text-center '>
        <i class="fa-solid fa-envelope clrw1"></i>
        <p className='text-light fw-bold'>psychiatrist@example.com</p>
      </div>
    </div>
  </div>
  <div className='col-md-3 mt-3 mt-md-0'>
    <div className='bgc h200'>
      <div className='bgi2 h200 justify-content-center align-content-center text-center'>
        <i class="fa-solid fa-map clrw1"></i>
        <p className='text-light fw-bold'>121 Avenue, New York, US</p>
      </div>
    </div>
  </div>
  <div className='col-md-4 mt-3 mt-md-0'>
    <div className='bggr h200'>
      <div className='bgi3 h200 justify-content-center align-content-center text-center'>
        <i class="fa-solid fa-phone-flip clrw12"></i>
        <p className='text-light fw-bold'>Contact us - 123-456-7890</p>
      </div>
    </div>
  </div>
  <div className='col-md-1'></div>
</div>
</div>

<div className='footer h100 align-content-center text-center mt-3 mt-md-0'>
<i class="fa-brands fa-instagram ms-3 clrg"></i>
<i class="fa-brands fa-twitter ms-3 clrg"></i>
<i class="fa-brands fa-facebook ms-3 clrg"></i>
<i class="fa-brands fa-linkedin ms-3 clrg"></i>
</div>
    </>
  )
}

export default Contact
