let usd = document.getElementById('usd')
let uzs = document.getElementById('uzs')
let natija = document.getElementById('natija')
let icn = document.getElementById('icon')

icn.addEventListener('click', ()=>{
let val = usd.value
usd.value = uzs.value
uzs.value = val
})







let request = new XMLHttpRequest()


request.addEventListener('readystatechange', ()=>{
if(request.readyState == 4){
let data = JSON.parse(request.responseText)
let kurs = data[0].Rate

usd.addEventListener('input', ()=>{
let val = usd.value
let result = kurs * val

  uzs.value = result.toFixed(2);

 






  })




}

})

request.open('GET', 'https://cbu.uz/uz/arkhiv-kursov-valyut/json/')
request.send()








