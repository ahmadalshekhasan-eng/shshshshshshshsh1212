const searchInput = document.getElementById("searchInput");

const results = document.getElementById("results");

const martyrs = JSON.parse(
    localStorage.getItem("martyrs")
) || [];

searchInput.addEventListener("input", () => {

    const value = searchInput.value.toLowerCase();

    results.innerHTML = "";

    const filtered = martyrs.filter(item =>

        item.name.toLowerCase().includes(value)

    );

    filtered.forEach(item => {

        results.innerHTML += `

        <div class="card">

            <img src="${item.image}">

            <h3>${item.name}</h3>

            <a href="details.html?id=${item.id}">
                عرض التفاصيل
            </a>

        </div>

        `;

    });

});

