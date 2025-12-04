    const apiKey = 'd2f2d71039687ac6e6f43b99675b6c58';
    

    async function getWeatherData(city) {
        if (!city) return;

        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;

        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error(`Cidade não encontrada ou erro na API: ${response.status}`);
            }
            const data = await response.json();
            updateDashboard(data);
        } catch (error) {
            console.error("Erro ao buscar dados do clima:", error);
            document.getElementById('city-name').innerText = "Erro ao carregar o clima.";
        }
    }

    function updateDashboard(data) {
        const cityName = data.name;
        const temperature = data.main.temp;
        const description = data.weather[0].description;
        const iconCode = data.weather[0].icon;
        const iconsUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        const dashboard = document.querySelector('.dashboard-container');

        dashboard.classList.remove('hot-bg', 'cold-bg');

        if (temperature > 20) {
            dashboard.classList.add('hot-bg')
        } else {
            dashboard.classList.add('cold-bg');
        }

        document.getElementById('city-name').innerText = cityName;
        document.getElementById('temperature').innerText = `${temperature}°C`;
        document.getElementById('description').innerText = description;
        document.getElementById('weather-icon').src = iconsUrl;
    }

        document.getElementById('search-button').addEventListener('click', () => {
            const cityInput = document.getElementById('city-input');
            const cityName = cityInput.value;

            getWeatherData(cityName);
        })

    getWeatherData('Feira de Santana');