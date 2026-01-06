import React from 'react'

function Charges() {
  return (
    <>
      <div className='text-center pt-5' id='charges'>
        <div className='mt-5'>
          <span className='fs-2 clrgr fw-bold'>Course Packages!</span>
          <div className='h10 w30 line3 mt-3 mx-auto'></div>
          <span className='d-block mt-3'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </span>

        </div>
      </div>

      <div className='col-9 mx-auto row mt-5'>

        <div className='col-md-4 col-12 text-center'>
          <div className="col-md-12 col-12 box p-3">

            <p className='fs-3 fw-bold'>Personal Session</p>
            <div className='h10 w30 line4 mt-3 mx-auto'></div>
            <ul className='mt-3'>
              <li>Lure aut eleifend delectus</li>
              <li>Maecenas semper pharetra</li>
              <li>Pure aut eleifend delectus</li>
            </ul>
            <p className='fs-4 fw-bold'>$99</p>
            <p>Per Hour</p>
          </div>
        </div>

        <div className='col-md-4 col-12  text-center mt-5 mt-md-0'>
          <div className="col-md-12 col-12 box p-3">
            <p className='fs-3 fw-bold'>Couple Session</p>
            <div className='h10 w30 line4 mt-3 mx-auto'></div>
            <ul className='mt-3'>
              <li>Sure aut eleifend delectus</li>
              <li>Paecenas semper pharetra</li>
              <li>Ture aut eleifend dele</li>
            </ul>
            <p className='fs-4 fw-bold'>$179</p>
            <p>Per Hour</p>
          </div>
        </div>

        <div className='col-md-4 text-center mt-5 mt-md-0'>
          <div className="col-md-12 col-12 box p-3">
            <p className='fs-3 fw-bold'>Group Session</p>
            <div className='h10 w30 line4 mt-3 mx-auto'></div>
            <ul className='mt-3'>
              <li>Aure aut eleifend delectus</li>
              <li>Paecenas semper pharetra</li>
              <li>Wure aut eleifend del</li>
            </ul>
            <p className='fs-4 fw-bold'>$299</p>
            <p>Per Hour</p>
          </div>
        </div>
      </div>


      <div className='mt-5 h500 w100 crg'>
        <div className='col-md-7 col-10 mx-auto'>
          <i class="fa-brands fa-pagelines mt-5 text-light fs-1"></i>
        </div>

        <div className='col-md-7 col-10 mx-auto'>
          <span className='d-block text-light pt-2 fs30 fw-bold'>Hendrerit massa morbi netus mollitia commodi,</span>
          <span className='d-block text-light fs30 fw-bold'>magni veritatis donec, senectus turpis ratione</span>
          <span className='d-block text-light fs30 fw-bold'>Bibendum.</span>
        </div>

        <div className='col-md-7 col-10 mx-auto'>
          <span className='d-block text-light mt-3'>Lectus cupidatat aptent occaecati nibh, distinctio lobortis eligendi, proident duis, quibusdam lacus</span>
          <span className='d-block text-light'>aptent, odio autem voluptas congue excepturi, tellus! Platea lobortis asperiores dis reprehenderit,</span>
          <span className='d-block text-light'>lacinia primis nascetur. Enim in. Mi porttitor maiores! Per hendrerit blandit mollit, pretium lorem,</span>
          <span className='d-block text-light'>occaecat euismod! Fringilla tortor necessitatibus aliquam fames varius tempora velit.</span>

          <div className='mt-5 row'>
            <div className='col-md-4'>
              <button className='bt1'>KNOW MORE
                <i class="fa-solid fa-arrow-right ms-2"></i>
              </button>
            </div>

            <div className='col-md-4'>
              <button className='bt2'>SUCCESS STORY
                <i class="fa-solid fa-arrow-right ms-2"></i>
              </button>
            </div>

            <div className='col-md-4'>
              <button className='bt1'>FREE GUIDE
                <i class="fa-solid fa-arrow-right ms-2"></i>
              </button>
            </div>
          </div>

        </div>
      </div>


      <div className='intt'>
        <div className='inttlg d-flex justify-content-center align-items-center'>

          <div className='box h400 w50 clrw'>

            <p className='fs-2 fw-bold text-center'>Meet Me On!</p>
            <div className='h10 w30 line4 mt-3 mx-auto'></div>

            <div className='col-10 mx-auto'>
              <table class="table mt-4">
                <tbody>
                  <tr>
                    <td>Monday</td>
                    <td></td>
                    <td className='text-end'>10:00 AM - 7:00 PM</td>
                  </tr>
                  <tr>
                    <td>Tuesday</td>
                    <td></td>
                    <td className='text-end'>10:00 AM - 7:00 PM</td>
                  </tr>
                  <tr>
                    <td>Wednesday</td>
                    <td></td>
                    <td className='text-end'>10:00 AM - 4:00 PM</td>
                  </tr>
                  <tr>
                    <td>Thursday</td>
                    <td></td>
                    <td className='text-end'>09:30 AM - 6:00 PM</td>
                  </tr>
                  <tr>
                    <td>Friday</td>
                    <td></td>
                    <td className='text-end'>10:00 AM - 7:00 PM</td>
                  </tr>
                  <tr>
                    <td>Saturday</td>
                    <td></td>
                    <td className='text-end text-success'>10:00 AM - 2:00 PM</td>
                  </tr>
                  <tr>
                    <td>Sunday</td>
                    <td></td>
                    <td className='text-end text-success'>Closed</td>
                  </tr>

                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Charges
