const container = document.getElementById("martyrs-container");

const localMartyrs = JSON.parse(localStorage.getItem("martyrs"));

if (localMartyrs && localMartyrs.length > 0) {

    showMartyrs(localMartyrs);

} else {

    fetch("data/martyrs.json")
        .then(response => response.json())
        .then(data => {

            localStorage.setItem(
                "martyrs",
                JSON.stringify(data)
            );

            showMartyrs(data);

        });

}

function showMartyrs(data) {

    container.innerHTML = "";

    data.forEach(martyr => {

        container.innerHTML += `

        <div class="card">

            <img src="${martyr.image}">

            <h3>${martyr.name}</h3>

            <p>سنة الميلاد: ${martyr.birth}</p>

            <p>تاريخ الاستشهاد: ${martyr.date}</p>

           <div class="buttons">

<a href="details.html?id=${martyr.id}">
التفاصيل
</a>

<button onclick="shareMartyr(${martyr.id})">
مشاركة
</button>

</div>

        </div>

        `;

    });

}

function shareMartyr(id){

const link =
window.location.origin +
window.location.pathname.replace("martyrs.html","") +
"details.html?id="+id;

navigator.clipboard.writeText(link);

alert("تم نسخ رابط الشهيد.");
}

