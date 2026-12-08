//reminder to add class to button
// const document = indwe
const targetOne = document.querySelector(".cart-items");
const targetTwo = document.querySelector(".cart-total");
let cartTotal = 0;


const filterer = document.querySelectorAll(".filterButton");
filterer.forEach((button) =>
  button.addEventListener("click", function (event) {
    console.log(button.dataset.item);
    const cards = document.querySelectorAll(".card");

    if (button.dataset.item == "1") {
      cards.forEach((card) => {
        card.classList.remove("hidden");
    });
    }
    else if (button.dataset.item == "2") {
      cards.forEach((card) => {
        if (card.classList.contains("cute")) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    }
    else if (button.dataset.item == "3") {
      cards.forEach((card) => {
        if (card.classList.contains("unstable")) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    }
    else if (button.dataset.item == "4") {
      cards.forEach((card) => {
        if (card.classList.contains("veggy")) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    }
    else if (button.dataset.item == "5") {
      cards.forEach((card) => {
        if (card.classList.contains("meaty")) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    }
  })
);



const buttons = document.querySelectorAll(".card button");
buttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    console.log("Data for the nearest Slime");




    console.log(event.target.closest(".card").getAttribute("data-item"));
    console.log(event.target.closest(".card").querySelector(".card-price").textContent);
    //go find item in array
    //items[data-item
   
    const card = event.target.closest('.card');
    const cardName = card.dataset.item;




//variable for price
const priceSlime = event.target.closest(".card").querySelector(".card-price").textContent;


    const listSlime = document.createElement('button');
    listSlime.textContent = cardName+"\n"+priceSlime;
    targetOne.appendChild(listSlime);




    console.log("Data to understand the cart problem")

    const valueAdding = event.target.closest(".card").querySelector(".card-price").textContent
    console.log(valueAdding);

    const valueAddingTo = document.querySelector(".cart-total").textContent;
    console.log(valueAddingTo);
   
    const valueAddingNum = parseInt(valueAdding.replace("₽"&&",", ""));
    console.log(valueAddingNum);

    const valueAddingToNum = parseInt(valueAddingTo.replace("₽"&&",",""));
    console.log(valueAddingToNum);


    cartTotal = (valueAddingToNum+valueAddingNum);
    console.log(cartTotal);
//adds things to the list
  targetTwo.textContent = cartTotal+"₽"




}
),
);


const remover = document.querySelectorAll(".cart-items");
remover.forEach((button) =>
  button.addEventListener("click", function (event) {
    console.log("Nearest Slime in the Cart");

  console.log(event.target.closest(".cart-items button").textContent);

  const slimeSelected = event.target.closest(".cart-items button").textContent;
  console.log(slimeSelected);
  const totalValue = document.querySelector(".cart-total").textContent;
  console.log(totalValue);
  const slimeSelectedNum = parseInt(slimeSelected.replaceAll(/[^0-9]/g, ""));
  console.log(slimeSelectedNum);
  const totalValueNum = parseInt(totalValue.replaceAll("₽",""))
  console.log(totalValueNum);
 
  const cartTotal=(totalValueNum-slimeSelectedNum);
console.log(cartTotal);
targetTwo.textContent = cartTotal + "₽"


  const slimeButton = event.target.closest(".cart-items button");
  const button = slimeButton;
  button.remove();




}
),
);

