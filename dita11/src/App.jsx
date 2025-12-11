import React from 'react'
import './App.css'
import devices from './data/devices.json'
const App = () => {
 
  console.log(devices)


  return (
    <>
      <div className='container'>
        <h1 className="title">Gaming Devices</h1>
       <div className='device-card'>
        {devices.map((device) => (
          <div className='device-card' key={device.id}>
            <img src={device.image} alt={device.name} className='device-image' />

            <h2 className='device-name'>{device.name}</h2>
            <p className='device-type'>Type: {device.type}</p>
            <p className='device-price'>Price: ${device.price}</p>
          </div>
        ))}</div> 
      </div>
      <footer className='footer'>
        <p>&copy; 2025 Gaming Devices Store. All rights reserved.</p>
        <div className='footer-links'>
          <a href='#'>Privacy</a>
          <a href='#'>Terms</a>
          <a href='#'>Contact</a>
        </div>
      </footer>
    </>
  )
}

export default App