const boton = document.getElementById("buscar");

boton.addEventListener("click", () => {
  const ciudad = document.getElementById("ciudad").value;

  limpiarLluvia();

  fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ciudad}`)
    .then(res => res.json())
    .then(data => {

      if (!data.results) {
        alert("Ciudad no encontrada");
        return;
      }

      const nombre = data.results[0].name;
      const lat = data.results[0].latitude;
      const lon = data.results[0].longitude;

      document.getElementById("lugar").textContent = nombre;

      return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m,apparent_temperature,precipitation`);
    })
    .then(res => res.json())
    .then(clima => {

      document.getElementById("temp").textContent =
        clima.current_weather.temperature + "°C";

      document.getElementById("wind").textContent =
        clima.current_weather.windspeed + " km/h";

      document.getElementById("feels").textContent =
        clima.hourly.apparent_temperature[0] + "°C";

      document.getElementById("humedad").textContent =
        clima.hourly.relativehumidity_2m[0] + "%";

      document.getElementById("lluvia").textContent =
        clima.hourly.precipitation[0] + " mm";

      const hoy = new Date();
      document.getElementById("fecha").textContent =
        hoy.toLocaleDateString();

      const code = clima.current_weather.weathercode;
      cambiarIcono(code);

      if (code > 60) {
        crearLluvia();
      }

    })
    .catch(error => console.log(error));
});


function cambiarIcono(code) {
  const icono = document.getElementById("iconoClima");

  if (code === 0) {
    icono.className = "fas fa-sun";
  } else if (code < 3) {
    icono.className = "fas fa-cloud-sun";
  } else if (code < 60) {
    icono.className = "fas fa-cloud";
  } else {
    icono.className = "fas fa-cloud-rain";
  }
}


function crearLluvia() {
  for (let i = 0; i < 60; i++) {
    let drop = document.createElement("div");
    drop.classList.add("rain");
    drop.style.left = Math.random() * 100 + "vw";
    drop.style.animationDuration = (Math.random() * 2 + 1) + "s";
    document.body.appendChild(drop);
  }
}

function limpiarLluvia() {
  document.querySelectorAll(".rain").forEach(e => e.remove());
}