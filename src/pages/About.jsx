import React from 'react'
import CountryFacts from '../api/countryData.json'
const About = () => {
  console.log(CountryFacts);
  return (
    
   <section className='section-about container'>
    <h2 className='container-title'>
      Here are the interesting facts
      <br />
      we are proud of
    </h2>
    {/* giving the key is necessary for React to track elements in the map method  */}

    <div className='gradient-cards'>
      {
        CountryFacts.map((country)=>{
          return(
            <div className='card' key={country.id}>        
              <div className='container-card bg-blue-box'>
                <p className='card-title'>{country.countryName}</p>
                <p>
                  <span className='card-description'>Capital:</span>
                  {country.capital}
                </p>
                 <p>
                  <span className='card-description'>Population:</span>
                  {country.population}
                </p>
                 <p>
                  <span className='card-description'>Interesting Fact:</span>
                  {country.interestingFact}
                </p>
              </div>

            </div>
          )
        })
      }
      {/* <div className='card'>
        <div className='container-card bg-blue-box'>
          <p className='card-title'>India</p>
          <p>
            <span className='card-description'>Capital:</span>
            Delhi
          </p>
           <p>
            <span className='card-description'>Population:</span>
            Delhi
          </p>
           <p>
            <span className='card-description'>Interesting Fact:</span>
            We Love India
          </p>
        </div>

      </div> */}
    </div>
   </section>
  )
}

export default About
