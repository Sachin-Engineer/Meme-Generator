const btn = document.querySelector('button')
const img = document.querySelector('img')

btn.addEventListener('click', () => {
    const randomNumber = Math.floor(Math.random()*208)
    // console.log(randomNumber)
    fetch('https://api.memegen.link/templates')
        .then(Response => Response.json())
        .then(data => {
            img.src = data[randomNumber].example.url
        }).catch(err => console.log(err))
})

// https://api.memegen.link/templates