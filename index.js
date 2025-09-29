let parentDiv = document.getElementById("parent");
let countryData;

async function fetchData() {
  try {
    const response = await fetch(
      "https://restcountries.com/v3.1/independent?status=true"
    );
    countryData = await response.json();
    // console.log(countryData);
    createCard();
  } catch (error) {
    console.error("Error", error);
  }
}
//  <div class="card mb-3" style="max-width: 540px;"> childdiv
//   <div class="row g-0">                            d1
//     <div class="col-md-4">                         d2
//       <img src="..." class="img-fluid rounded-start" alt="...">
//     </div>
//     <div class="col-md-8">                         d3
//       <div class="card-body">                      d4
//         <h5 class="card-title">Card title</h5>
//         <p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
//         <p class="card-text"><small class="text-body-secondary">Last updated 3 mins ago</small></p>
//       </div>
//     </div>
//   </div>
// </div>

function createCard() {
  parentDiv.innerHTML = "";
  countryData.forEach((country) => {
    let childCard = document.createElement("div");
    childCard.classList.add("card");

    let div1 = document.createElement("div");
    div1.classList.add("row");
    div1.classList.add("g-0");

    let div2 = document.createElement("div");
    div2.classList.add("col-5");

    let img = document.createElement("img");
    img.setAttribute("src", country.flags.png);
    // img.classList.add("img-fluid");
    img.classList.add("rounded-start");
    // img.style.width = "100%";
    // img.style.height = "100%";
    img.style.objectFit = "fill";

    div2.append(img);

    let div3 = document.createElement("div");
    div3.classList.add("col-7");

    let div4 = document.createElement("div");
    div4.classList.add("card-body");
    div4.style.paddingTop = "6px";

    let p1 = document.createElement("p");
    p1.classList.add("card-title");
    let p1Content = document.createTextNode("Country : " + country.name.common);
    p1.append(p1Content);

    let p2 = document.createElement("p");
    p2.classList.add("card-text");
    let p2Content = document.createTextNode(
      "Capital : " + country.capital?.[0] || "Not available"
    );
    p2.append(p2Content);

    let p3 = document.createElement("p");
    p3.classList.add("card-text");
    let p3Content = document.createTextNode(
      "Continent : " + country.continents?.[0] || "Unknown"
    );
    p3.append(p3Content);

    let p4 = document.createElement("p");
    p4.classList.add("card-text");
    let p4Content = document.createTextNode(
      "Sub-region : " + country.subregion || "Not specified"
    );
    p4.append(p4Content);

    let p5 = document.createElement("p");
    p5.classList.add("card-text");
    let p5Content = document.createTextNode(
      "Population : " + country.population?.toLocaleString() || "N/A"
    );
    p5.append(p5Content);

    div4.append(p1);
    div4.append(p2);
    div4.append(p3);
    div4.append(p4);
    div4.append(p5);

    div3.append(div4);

    div1.append(div2);
    div1.append(div3);

    childCard.append(div1);

    parentDiv.appendChild(childCard);
  });
}

async function filterData(event) {
  // console.log(event.target.value)
  try {
    const response = await fetch(
      `https://restcountries.com/v3.1/region/${event.target.value}`
    );
    countryData = await response.json();
    // console.log(countryData);
    createCard();
  } catch (error) {
    console.error("Error", error);
  }
}

fetchData();
