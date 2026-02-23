import React from 'react'
import "./Card.css";
function Card() {
  return (
     <div className="appointment-container">
      <div className="appointment-tittle">
       <h1> Book Your Appointment</h1>
      </div>
      <div className="appointment-card">
      <form className="appointment-form">
        <div className="form-group full-width">
            <label>Full Name</label>
            <input 
              type="text" 
              className="form-input"/>
          </div>
          <div className="form-row">
            <div className="form-group half-width">
              <label>Email Address</label>
              <input 
                type="email"
                className="form-input"/>
            </div>

            
            <div className="form-group half-width">
              <label>Phone Number</label>
              <input 
              
                className="form-input"
                
              />
            </div>

          </div>

          
          <div className="form-group full-width">
            <label>Select Service</label>
            <select className="form-input">
              <option>Choose a service...</option>
              <option>iolf</option>
              <option>gftyl</option>
              <option>abc</option>
              <option>xyz</option>
            </select>
          </div>

      
          <div className="form-row">
            <div className="form-group half-width">
              <label>Preferred Date</label>
              <input 
                type="date"
                className="form-input"/>
            </div>

            
            <div className="form-group half-width">
              <label>Preferred Time Slot</label>
              <select className="form-input">
                <option>Select a time...</option>
                <option>09:00 AM</option>
                <option>11:00 AM</option>
                <option>02:00 PM</option>
                <option>04:00 PM</option>
              </select>
            </div>

          </div>

        
          <div className="form-group full-width">
            <label>Additional Notes (Optional)</label>
            <textarea 
              className="form-textarea"
              rows="4"
              placeholder="Enter any additional notes..."></textarea>
          </div>

          <button type="submit" className="submit-btn">
            REQUEST APPOINTMENT
          </button>

        </form>
    </div>
    </div>
  )
}

export default Card;

