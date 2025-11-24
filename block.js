let weatherApp = document.querySelector('.weather-app') // бекндтеги малыматардын (шаарлардын)карточкасын рендерлоо

function renderCity(data) { // бекндтеги малыматардын (шаарлардын)карточкасын рендерлоо
    weatherApp.innerHTML = ''  // бекндтеги малыматардын (шаарлардын)карточкасын тазалоо
    let weatherCard = Document.createElement('div')
    weatherCard.classList.add('weather-card')


    let info = document.createElement('div') // бекндтеги малыматардын (шаарлардын)инфо
    info.classList.add('info') // бекндтеги малыматардын (шаарлардын)инфо


    let weatherIcon = document.createElement('div') // бекндтеги малыматардын (шаарлардын)иконкасы
    weatherIcon.classList.add('weather-icon') // бекндтеги малыматардын (шаарлардын)иконкасы

    let  temp = Math.round(data.main.temp)  // бекндтеги малыматардын (шаарлардын)градусу
    let iconSrc = cityGet(temp)  // бекндтеги малыматардын (шаарлардын)градусу
    weatherIcon.innerHTML = `<img src="${iconSrc}" `  // бекндтеги малыматардын (шаарлардын)градусу


    let cityName = `<h2>${data.name}</h2>`  // бекндтеги малыматардын (шаарлардын)шаарынын аты
    let temperature = ` <p class="temperatura">${temp}°C </p>`  // бекндтеги малыматардын (шаарлардын)градусу
    let description = `<p class="description"> ${data.weather[0].description} </p>`  // бекндтеги малыматардын (шаарлардын)описание
        let speed = `<p class="speed">  ${data.wind.speed} km/h </p>`  // бекндтеги малыматардын (шаарлардын)скорость ветра


        info.innerHTML = cityName + temperature + description + speed  // бекндтеги малыматардын (шаарлардын)инфо
        weatherCard.append(info, weatherIcon)  // бекндтеги малыматардын (шаарлардын)карточкасы
        weatherApp.append(weatherCard)  // бекндтеги малыматардын (шаарлардын)карточкасын кошуу
    }