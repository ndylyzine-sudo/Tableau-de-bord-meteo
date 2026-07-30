const meteo = {
    abidjan: {
        ville: "Abidjan",
        temperature: "31°C",
        ciel: "Ensoleillé",
        humidite: "75%",
        vent: "14 km/h",
        icone: "☀️"
    },

    yamoussoukro: {
        ville: "Yamoussoukro",
        temperature: "28°C",
        ciel: "Nuageux",
        humidite: "68%",
        vent: "12 km/h",
        icone: "☁️"
    },

    bouake: {
        ville: "Bouaké",
        temperature: "30°C",
        ciel: "Partiellement nuageux",
        humidite: "65%",
        vent: "18 km/h",
        icone: "⛅"
    },

    sanpedro: {
        ville: "San-Pédro",
        temperature: "27°C",
        ciel: "Pluvieux",
        humidite: "89%",
        vent: "20 km/h",
        icone: "🌧️"
    },

    korhogo: {
        ville: "Korhogo",
        temperature: "35°C",
        ciel: "Très ensoleillé",
        humidite: "42%",
        vent: "16 km/h",
        icone: "🌞"
    },

    man: {
        ville: "Man",
        temperature: "24°C",
        ciel: "Orageux",
        humidite: "91%",
        vent: "22 km/h",
        icone: "⛈️"
    }
};

// Sélection des éléments HTML
const citySelect = document.getElementById("citySelect");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const sky = document.getElementById("sky");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");
const weatherCard = document.querySelector(".weather-card");

// Fonction de mise à jour
function afficherMeteo(ville) {

    const data = meteo[ville];

    cityName.textContent = data.ville;
    temperature.textContent = data.temperature;
    sky.textContent = data.ciel;
    humidity.textContent = data.humidite;
    wind.textContent = data.vent;
    weatherIcon.textContent = data.icone;

    // Petite animation
    weatherCard.classList.remove("animation");

    void weatherCard.offsetWidth;

    weatherCard.classList.add("animation");
}

// Changement de ville
citySelect.addEventListener("change", function () {
    afficherMeteo(this.value);
});

// Affichage initial
afficherMeteo(citySelect.value);