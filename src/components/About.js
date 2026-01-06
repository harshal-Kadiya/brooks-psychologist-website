import React from 'react'

function About() {
  return (
    <>
      <div className='bg2 text-center pt-5' id='about'>
        <div className='mt100 px-3'>
          <span className='fs-2 clrgr fw-bold'>I Can Solve </span>
          <span className='fs-2 clrg fw-bold'>Your Problems!</span>

          <p className='clrgr fs-3 fw-bold mt-4'>Call: 123-456-7890</p>

          <span className='d-block'>
            Non mauris reiciendis velit voluptatibus neque, nascetur iaculis culpa!
          </span>
          <span className='d-block'>
            Qui repellat no urna illo perferendis consectetu.
          </span>

          <img
            src={require('../img/sign.png')}
            className='mt-4 img-fluid'
            alt="signature"
          />

          <div className='line2 mt-4 mx-auto'></div>

          <div className='row col-12 col-md-11 mx-auto mt-5'>

            <div className='col-md-3 col-sm-6 col-12 mb-4'>
              <img src={require('../img/panic.png')} className='h70 w-25 img-fluid' />
              <p className='fs-5 mt-2'>Panic Attacks</p>
              <span>Lorem elit tellus, luctus nec ullamcorper mattis.</span>
            </div>

            <div className='col-md-3 col-sm-6 col-12 mb-4'>
              <img src={require('../img/bipolar.png')} className='h70 w-25 img-fluid' />
              <p className='fs-5 mt-2'>Bipolar Disorder</p>
              <span>Lorem elit tellus, luctus nec ullamcorper mattis.</span>
            </div>

            <div className='col-md-3 col-sm-6 col-12 mb-4'>
              <img src={require('../img/family.png')} className='h70 w-25 img-fluid' />
              <p className='fs-5 mt-2'>Family Education</p>
              <span>Lorem elit tellus, luctus nec ullamcorper mattis.</span>
            </div>

            <div className='col-md-3 col-sm-6 col-12 mb-4'>
              <img src={require('../img/recreation.png')} className='h70 w-25 img-fluid' />
              <p className='fs-5 mt-2'>Recreational Therapy</p>
              <span>Lorem elit tellus, luctus nec ullamcorper mattis.</span>
            </div>

          </div>
        </div>
      </div>

      <div className='bgg h200 d-flex align-items-center px-3'>
        <div className="row w-100">
          <div className='col-md-7 col-12 text-center text-md-start'>
            <p className='fs-4 fw-bold'>
              Are You Looking for a Perfect Psychiatrist?
            </p>
          </div>
          <div className='col-md-5 col-12 text-center text-md-end'>
            <button className='btn2 mt-3 mt-md-0'>CONTACT BROOKS</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default About
