import React from 'react'
import { Form } from 'react-router-dom'

export const contactData=async({request})=>{
    try{
      const res=await request.formData();
      const data=Object.fromEntries(res);
      console.log(data);
      return null;
    }catch(error){
      console.log(error.message);
    }
  }
const Contact = () => {
  return (
    <div className='container'>
      <h1>Contact Us</h1>
      <p>get in touch with us </p>
      <div className='row row-cols-2'>
        <Form method='POST' action='/contact' className='col'>
      <div className='row'>
        <div className='row'>
          <label htmlFor="name">Full Name: </label>
          <input type="text" name="name" id="name" placeholder='enter your name' className="col-9"/>
        </div>
        <div className='row'>
          <label htmlFor="email">Email Address: </label>
          <input type="email" name="email" id="email" placeholder='abc@muska.com' className="col-9"/>
        </div>
        <div className='row'>
          <label htmlFor="message">Message:</label>
          <textarea className="col-9" name='messages' id='message' rows="7" placeholder='we are always here to help you'></textarea>
        </div>
        <div className="row p-4" >
          <button className="col-4 bg-danger">submit</button>
        </div>
      </div>
      </Form>
      <div className="col">
        <img src="./contact.png" alt="" width="100%"/>
      </div>
      </div>
      
    </div>
  )
}

export default Contact
