import React from 'react'
import './Loader.css'
const Loader = () => {
  return (
    <div className='containers align-content-center'>
      <div className='outerDivLoader m-auto d-flex'>
        <div className='innerDivLoader1 '></div>
        <div className='innerDivLoader2'></div>
      </div>
      {/* <div class="loader-wrapper">
  <div class="loader"></div>
</div> */}
    </div>
  )
}

export default Loader
