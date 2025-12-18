import React from 'react'

const Contact = () => {
  const handleFormSubmit = (formData)=>{
    const formInputData = Object.fromEntries(formData.entries());
    console.log(formInputData);
  }
  return (
    <div>
   <section className='section-contact '>
    <h2 className='container-title '>Contact us</h2>
    <div className='contact-wrapper container'>
    <form action={
      handleFormSubmit
    }>
      <input 
      type="text"
      required
      autoComplete='false'
       placeholder='Enter Your name'
       name='username'
      //  name property is important for passing the data in backend 
      />
      <input 
      type="email"
      className='form-control'
      placeholder='Enter your email'
      name='email'
      required
      autoComplete='false'
      />
      <textarea 
      className='form-control'
      rows="10"
      placeholder='Enter your message'
      name="message" 
      required
      autoComplete='false'

      id="">
   </textarea>
   <button type='submit' value='send'>Send</button>
    </form>
    </div>
    </section>
    </div>
  )
}

export default Contact
