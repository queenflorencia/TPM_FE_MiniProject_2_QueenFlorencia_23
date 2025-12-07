function saveProduct(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let category = document.getElementById("category").value;
  let price = document.getElementById("price").value;
  let desc = document.getElementById("desc").value;

  let fileInput = document.getElementById("photo");
  let file = fileInput.files[0];

  if (file) {
    let reader = new FileReader();

    reader.onload = function (e) {
      saveToStorage(e.target.result);
    };

    reader.readAsDataURL(file);
  } else {
    saveToStorage("https://via.placeholder.com/200");
  }

  function saveToStorage(photoData) {
    let product = {
      name,
      category,
      price,
      desc,
      photo: photoData,
    };

    let list = JSON.parse(localStorage.getItem("products")) || [];
    list.push(product);
    localStorage.setItem("products", JSON.stringify(list));

    window.location.href = "products.html";
  }
}

function loadProducts() {
  let list = JSON.parse(localStorage.getItem("products")) || [];
  let area = document.getElementById("product-container");
  if (!area) return;

  area.innerHTML = "";

  list.forEach((p) => {
    area.innerHTML += `
            <div class="product-card">
                <img src="${p.photo}">
                <h3>${p.name}</h3>
                <p><b>Category:</b> ${p.category}</p>
                <p><b>Price:</b> ${p.price}</p>
                <p style="margin-top:8px;">${p.desc}</p>
            </div>
        `;
  });
}
