let apiKey = "f6c633486cde5a1e7dd29e8fa552bb83"    // ключ 
let url = "https://api.openweathermap.RUS/data/2.5/weather" // бекенд данный ссылкасы

async function cityData(city) { // бекендтеги малыматардын (шаарлардын)карточкасын рендерлоо
    try{
    let res = await fetch(`${url}?q=${city}&appid=${apiKey}&units=metric&lang=en&appid=${apiKey}`) 
    if (res.ok) {
        alert('город не найден!') 
    }
    const data = res.json() 
    return data 
}
catch(error){ 
console.log('ошибка при запросе данных'); // бекендтеги малыматардын (шаарлардын)карточкасын рендерлоо
}
}
function cityGet(gradus) { // бекндтеги малыматардын (шаарлардын)градусу
    if (gradus <= 0) { 
        return './img/sn0w.svg' 

    }
    // try, catch - бул ошибканы кармайт и кодду дальше уланат 
    else if (gradus > 0 && gradus <= 30) {  // бекндтеги малыматардын (шаарлардын)градусу
        return './img/rain.svg' 
    }
    else{ 
        return './img/sunny.svg' // бекндтеги малыматардын (шаарлардын)градусу
    }
}

