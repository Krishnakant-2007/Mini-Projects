const button = document.querySelector("#btn")
const facts = document.querySelector("#result")
const clear = document.querySelector("#clear")

const URL = "https://catfact.ninja/fact"
const getFact = async() => {
    let response = await fetch(URL)
    let data = await response.json()
    facts.innerText = data.fact
}

button.addEventListener("click", getFact)
clear.addEventListener("click", ()=>{
    facts.innerText = ""
})