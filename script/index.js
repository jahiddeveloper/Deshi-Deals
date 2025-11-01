function getElement(id) {
  let element = document.getElementById(id);
  return element;
}

// Travarsing

let cardBtns = document.getElementsByClassName("card-btn");

for (let cardBtn of cardBtns) {
  cardBtn.addEventListener("click", function () {
    let productImg =
      cardBtn.parentNode.parentNode.parentNode.childNodes[1].childNodes[1].src;
    let productTitle =
      cardBtn.parentNode.parentNode.parentNode.children[2].children[0]
        .innerText;
    let productPrice = parseInt(
      cardBtn.parentNode.parentNode.parentNode.children[2].children[1]
        .children[0].innerText
    );

    let totalPrice = parseInt(getElement("total-price").innerText);

    let currentTotal = productPrice + totalPrice;
    console.log(currentTotal);
    getElement("total-price").innerText = currentTotal;

    let totalQuantity = parseInt(getElement("total-quantity").innerText);
    let currentQuantity = totalQuantity + 1;
    getElement("total-quantity").innerText = currentQuantity;

    let cardContainer = getElement("card-container");

    let newCard = document.createElement("div");
    newCard.innerHTML = `
                <div class="bg-[#f4f1f1] px-8 py-3 rounded-xl shadow-sm mt-3 flex justify-between       items-center">
                    <img src="${productImg}" alt="" class="w-20">
                    <div>
                        <h2 class="text-xl font-bold">${productTitle}</h2>
                        <p class="mt-3 text-[#11111180] text-xl"><span>${productPrice}</span> TK.</p>
                    </div>
                </div>
        `;

        cardContainer.append(newCard);
  });
}

// document.getElementById("card-btn-1").addEventListener("click", function () {
//   let title = getElement("card-title-1").innerText;
//   let price = parseInt(getElement("card-price-1").innerText);

//   let totalPrice = parseInt(getElement("total-price").innerText);

//   let currentTotal = totalPrice + price;

//   getElement("total-price").innerText = currentTotal.toFixed(2);

//   let totalQuantity = parseInt(getElement("total-quantity").innerText);
//   let currentQuantity = totalQuantity + 1;

//   getElement("total-quantity").innerText = currentQuantity;

//   let cardContainer = getElement("card-container");

//   let newCard = document.createElement("div");
//   newCard.innerHTML = `

//                 <div
//                   class="flex justify-between items-center bg-[#f4f1f1] px-5 py-3 rounded-lg mt-3"
//                 >
//                   <img class="w-20" src="./assets/kitchen-2.png" alt="" />
//                   <div>
//                     <h2 class="text-xl font-bold">${title}</h2>
//                     <p class="text-[#11111180] mt-3">${price} TK.</p>
//                   </div>
//                 </div>

//     `;

//     cardContainer.append(newCard)
// });
