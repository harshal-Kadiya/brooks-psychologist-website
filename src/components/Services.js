import React from 'react'

function Services() {
  return (
    <>
      <div className='text-center pt-5' id='service'>
        <div className='mt-5'>
          <span className='fs-2 clrgr fw-bold'>My Services</span>
          <div className='line3 mt-4 mx-auto'></div>
          <span className='d-block mt-4'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus mattis, pulvinar leo Fusce quis</span><span className='d-block'> urna metus. Donec et lacus et sem lacinia cursus.</span>

        </div>
      </div>

      <div className='col-10 mx-auto row mt-5'>
        <div className='col-md-3 col-12 p-0'>
          <img src={require('../img/service1.jpg')} className='h278 w100 img-fluid' />
        </div>

        <div className='col-md-3 h250 p-0'>
          <div className='p-4'>
            <i class="fa-solid fa-lightbulb fs-2 ic"></i>
            <span className='d-block fs-4 mt-1'>Get help in sorting</span>
            <span className='d-block fs-4'>the creative block</span>
            <span className='d-block fs-4'>in your professional</span>
            <span className='d-block fs-4'> life</span>
          </div>
        </div>

        <div className='col-md-3 p-0'>
          <img src={require('../img/service2.jpg')} className='h278 w100 img-fluid' />
        </div>

        <div className='col-md-3 h278 p-0'>
          <div className='p-4'>
            <i class="fa-solid fa-clock fs-2 mt-5 ic"></i>
            <span className='d-block fs-4 mt-1'>Timely personal</span>
            <span className='d-block fs-4'>training session for</span>
            <span className='d-block fs-4'>couple a week.</span>
          </div>
        </div>
      </div>

      <div className='col-10 row mx-auto'>

        <div className='col-md-3 p-0 build text-light'>
          <div className='buildlg p-4'>
            <i class="fa-solid fa-handshake fs-2 text-light mt-5"></i>
            <span className='d-block fs-4 mt-1'>We can help you in</span>
            <span className='d-block fs-4'>anger and time</span>
            <span className='d-block fs-4'>management</span>
          </div>
        </div>

        <div className='col-md-6 p-0 mt-5 mt-md-0'>
          <img src={require('../img/service4.jpg')} className='h278 w100 img-fluid' />
        </div>
        <div className='col-md-3 p-0 mt-5 mt-md-0'>
          <img src={require('../img/service5.jpg')} className='h278 w278 img-fluid' />
        </div>
      </div>

      <div className='col-10 row mx-auto'>
        <div className='col-md-3 p-0'>

        </div>
        <div className='col-md-3 p-0 mt-5 mt-md-0'>
          <img src={require('../img/service6.jpg')} className='h278 w278 img-fluid' />
        </div>
        <div className='col-md-3 h278 w278 p-0'>
          <div className='p-4'>
            <i class="fa-solid fa-heart fs-2 mt-5"></i>
            <span className='d-block fs-4 mt-1'>Learn to spend</span>
            <span className='d-block fs-4'>time & money in a</span>
            <span className='d-block fs-4'>convenient manner.</span>
          </div>
        </div>
      </div>
    </>
  )
}

export default Services
