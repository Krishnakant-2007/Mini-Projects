const base_url = "https://latest.currency-api.pages.dev/v1/currencies";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector(".Exchange")
const fromCurr = document.querySelector(".from select")
const toCurr = document.querySelector(".to select")
const message = document.querySelector(".msg")

for (let select of dropdowns) {
    for (currCode in countryCodes) {
        let newOption = document.createElement("option")
        newOption.innerText = countryCodes[currCode]
        newOption.value = currCode;
        if (select.name === "from" && currCode === "USD") {
            newOption.selected = "selected"
        } else if (select.name === "to" && currCode === "INR") {
            newOption.selected = "selected"
        }
        select.append(newOption)
    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
};

const updateFlag = (element) => {
    let currCode = element.value;
    let country = countryCodes[currCode]
    let newSrc = `https://flagsapi.com/${country}/flat/64.png`
    let img = element.parentElement.querySelector("img")
    img.src = newSrc
}

btn.addEventListener("click", async (evt) => {
    evt.preventDefault();

    try {
        let amount = document.querySelector(".amount input");
        let amtVal = Number(amount.value);

        if (amtVal < 1 || isNaN(amtVal)) {
            amtVal = 1;
            amount.value = "1";
        }

        const URL = `${base_url}/${fromCurr.value.toLowerCase()}.json`;

        let response = await fetch(URL);

        if (!response.ok) {
            throw new Error("API request failed");
        }

        let data = await response.json();

        // rate = data.usd.inr

        let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];  //access Dynamically

        let finalAmount = amtVal * rate;

        message.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;

    } catch (error) {
        console.log("Error:", error);
        message.innerText = "Something went wrong!";
    }
});