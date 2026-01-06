import React from 'react'

function Appointment() {
  return (
    <>
      <div className='bg3 py-5' id='appointment'>
        
        <div className='text-center'>
          <div className='mt-3'>
            <span className='fs-2 clrgr fw-bold'>Get In Touch!</span>
            <div className='h10 w30 line5 mt-3 mx-auto'></div>
          </div>
        </div>

        <div className='container mt-4'>
          <div className='row justify-content-center'>
            <div className='col-12 col-md-8 col-lg-6'>

              <form className='text-center'>

                <div className='row g-3'>
                  <div className='col-12 col-md-6'>
                    <input
                      type='text'
                      placeholder='Your Name'
                      className='form-control'
                    />
                  </div>

                  <div className='col-12 col-md-6'>
                    <input
                      type='email'
                      placeholder='Your Email'
                      className='form-control'
                    />
                  </div>

                  <div className='col-12 col-md-6'>
                    <input
                      type='number'
                      placeholder='Phone Number'
                      className='form-control'
                    />
                  </div>

                  <div className='col-12 col-md-6'>
                    <input
                      type='text'
                      placeholder='Subject'
                      className='form-control'
                    />
                  </div>

                  <div className='col-12'>
                    <textarea
                      placeholder='Your Message'
                      className='form-control h100'
                    ></textarea>
                  </div>

                  <div className='col-12'>
                    <button className='send mt-3'>
                      SEND MESSAGE
                    </button>
                  </div>
                </div>

              </form>

            </div>
          </div>
        </div>

      </div>
    </>
  )
}

export default Appointment
