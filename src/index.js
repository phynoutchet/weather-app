import './style.css'


const card = document.querySelector('.weather-card')
document.getElementById('city-form').addEventListener('submit', (e) => {
    e.preventDefault()

    const city = document.getElementById('city').value
    climate(city)
})

async function climate(city) {
    const apiKey = 'YX89TA8U69LD52KXLWJ26RRA9';
    
    try {
        const response = await fetch(
  `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=${apiKey}&unitGroup=metric`);

      const data = await response.json();

      const weather = data.currentConditions
      
      card.innerHTML = `
    <h2>${data.resolvedAddress}</h2>
    <p>🌡️ ${weather.temp}°C</p>
    <p>🤔 Feels like ${weather.feelslike}°C</p>
    <p>🌤️ ${weather.conditions}</p>
    <p>💧 Humidity: ${weather.humidity}%</p>
    <p>💨 Wind: ${weather.windspeed} km/h</p>
`
      
    } catch(error) {
        console.log(error)
    };


}
