// ! FETCH usulu

// const getData = () => {
//     fetch("https://fakestoreapi.com/products", {
//         method: "GET"
//     })
//         .then((res) => res.json())
//         // .then((data)=>console.log(data))
//         .then((data) => {
//             // console.log(data);
//             data.forEach((item) => {
//                 let ul = document.getElementById("ul")
//                 let card = document.createElement("div")
//                 card.classList.add("card")
//                 card.innerHTML += `
//                 <img src="${item.image}" alt="${item.title}"> 
//                 <h3>${item.title}</h3>
//                 <span>$${item.price}</span>
//                 `
//                 ul.appendChild(card);
//             })
//         })
// }
// getData()



// ! AXIOS usulu

let db;

async function getApi() {
    try {
        await axios.get("https://fakestoreapi.com/products")
            .then((res) => {
                let container = document.querySelector(".container")
                db = res.data

                res.data.map((item) => {
                    // console.log(item);

                    container.innerHTML +=
                        `<div class="boxContainer">
                            <img src="${item.image}" alt="">
                            <div class="boxContent">
                                <h4>${item.title.length > 50 ? item.title.split("").splice(0, 50).join("") + "..." : item.title}</h4>
                                <h3>$${item.price}</h3>
                                <button onclick ="getAddBasket(${item.id})">Add to basket</button>
                                </div>
                        </div>`
                })
            })
    } catch (error) {
        console.log(error);
    }
}
getApi()

function getAddBasket(id) {
    // console.log("basket ise dushdu");
    // console.log(item);
    // console.log(id);
    let result = db.find((item) => item.id == id)
    console.log(result);
    if (result) {
        let getBasket = JSON.parse(localStorage.getItem("basket")) || [];
        let checkBasket = getBasket.find((item) => item.id == id)
        if (checkBasket) {
            alert("artiq sebetde movcuddur")
        } else {
            ("elave olundu")
            getBasket.push(result)
            localStorage.setItem("basket", JSON.stringify(getBasket))
        }
    }
    getLengthBasket()
}


function getLengthBasket() {
    let getBasket = JSON.parse(localStorage.getItem("basket")) || [];
    let specialCount = document.getElementById("specialCount")
    specialCount.innerHTML = ""
    specialCount.innerHTML = getBasket.length
}
getLengthBasket()










// function getDate() {
//     let date = new Date();
//     let day = document.getElementById("day")
//     let hour = document.getElementById("hour")
//     let minute = document.getElementById("minute")
//     let second = document.getElementById("second")

//     day.innerHTML = ""
//     day.innerHTML = date.getDate()
//     hour.innerHTML = ""
//     hour.innerHTML = date.getHours()
//     minute.innerHTML = ""
//     minute.innerHTML = date.getMinutes()
//     second.innerHTML = ""
//     second.innerHTML = date.getSeconds()
// }

// setInterval(() => {
//     getDate()

// }, 1000)
