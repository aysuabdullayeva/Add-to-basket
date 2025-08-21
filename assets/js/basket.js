

function getBasketLocal() {
    let container = document.querySelector(".container")
    let getBasket = JSON.parse(localStorage.getItem("basket")) || [];
    container.innerHTML = ""

    if (getBasket.length > 0) {
        getBasket.map((item) => {
            container.innerHTML +=
                `<div class="boxContainer">
                                <img src="${item.image}" alt="">
                                <div class="boxContent">
                                    <h4>${item.title.length > 50 ? item.title.split("").splice(0, 50).join("") + "..." : item.title}</h4>
                                    <h3>$${item.price}</h3>
                                    <button class"errBtn" onclick ="getRemoveBasket(${item.id})">Remove basket</button>
                                    </div>
                            </div>`


        })
    } else {
        container.innerHTML += `<h1 class="error">BASKET BOSDUR</h1>`
    }
}

getBasketLocal()

    
function getRemoveBasket(id) {
    let getBasket = JSON.parse(localStorage.getItem("basket")) || [];
    let newBAsket = getBasket.filter((item) => item.id != id)
    localStorage.setItem("basket", JSON.stringify(newBAsket))
    getLengthBasket()
}





function getLengthBasket() {
    let getBasket = JSON.parse(localStorage.getItem("basket")) || [];
    let specialCount = document.getElementById("specialCount")
    specialCount.innerHTML = ""
    specialCount.innerHTML = getBasket.length
}
getLengthBasket()