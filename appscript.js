document.getElementById('getWeather').addEventListener('click', async () => {

    const city = document.getElementById('cityInput').value;

    const apiKey = '61d9593bdbce40dfbde140229262504';

    const resultDiv = document.getElementById('result');



    if (!city) {

        resultDiv.innerText = "Please enter a city.";

        return;

    }



    try {

        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`);

        const data = await response.json();

       

        if (data.error) {

            resultDiv.innerText = "City not found.";

        } else {

            resultDiv.innerText = `Temp in ${data.location.name}: ${data.current.temp_c}°C`;

        }

    } catch (error) {

        resultDiv.innerText = "Error fetching data.";

    }

});

