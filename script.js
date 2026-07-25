function getProducts(parameter = localStorage.getItem("para")) {
  parameter = parameter || "";
  let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

  document.querySelector("b").innerText = cartItems.length; 
  document.querySelector(".dropdown").value = parameter;

  if (parameter == "Price Low To High") {
    const products = JSON.parse(localStorage.products);
    for (const key in products) {
      products[key].sort((a, b) => {
        return a.price - b.price;
      });
    }
    localStorage.setItem("filterData", JSON.stringify(products));
  } else if (parameter == "Price High To Low") {
    const products = JSON.parse(localStorage.products);
    for (const key in products) {
      products[key].sort((a, b) => {
        return b.price - a.price;
      });
    }
    localStorage.setItem("filterData", JSON.stringify(products));
  } else if (parameter.length == 0) {
    localStorage.setItem("filterData", localStorage.getItem("products"));
  } else {
    const products = JSON.parse(localStorage.products);
    for (const key in products) {
      console.log(key);
      var temp = products[key].filter((data) => {
        return data.model.toLowerCase().includes(parameter.toLowerCase());
      });
      products[key] = temp;
    }
    localStorage.setItem("filterData", JSON.stringify(products));
  }

  const products = JSON.parse(localStorage.getItem("filterData"));
  for (const key in products) {
    let section = document.createElement("section");
    let h2 = document.createElement("h2");

    h2.append(key);
    section.appendChild(h2);

    let main = document.createElement("main");

    for (const element of products[key]) {
      let div = document.createElement("div");
      let h3 = document.createElement("h3");
      let img = document.createElement("img");
      let h4 = document.createElement("h4");
      let h5 = document.createElement("h5");
      let p = document.createElement("p");
      let button = document.createElement("button");

      h3.append(element.brand);
      h4.append(element.model);
      h5.append("₹" + element.price);
      p.append(element.description);
      button.append("Add To Cart");

      img.src = element.image;

      div.appendChild(h3);
      div.appendChild(img);
      div.appendChild(h4);
      div.appendChild(h5);
      div.appendChild(p);
      div.appendChild(button);

      main.appendChild(div);
    }

    section.appendChild(main);
    document.querySelector(".wrapper").appendChild(section);
  }
}
if (!localStorage.getItem("cartItems")) {
  localStorage.setItem("cartItems", JSON.stringify([]));
}

getProducts();

document.querySelector(".dropdown").onchange = function (event) {
  localStorage.setItem("para", event.target.value);
  location.href = "index.html";
};

document.body.addEventListener("click", function (event) {
  if (event.target.tagName == "BUTTON") {
    let cartData = JSON.parse(localStorage.getItem("cartItems")) || [];

    cartData.push(event.target.parentElement.children[2].innerText);

    localStorage.setItem("cartItems", JSON.stringify(cartData));

    document.querySelector("b").innerText = cartData.length;
  } else if (event.target.closest(".cart")) {
    location.href = "cart.html";
  }
});