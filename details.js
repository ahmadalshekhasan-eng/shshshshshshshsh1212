const params = new URLSearchParams(window.location.search);

const martyrId = Number(params.get("id"));

const martyrs = JSON.parse(
    localStorage.getItem("martyrs")
) || [];

const martyr = martyrs.find(
    item => item.id === martyrId
);

const details = document.getElementById("details");

if (martyr) {

    details.innerHTML = `

    <img src="${martyr.image}" class="details-image">

    <h1>${martyr.name}</h1>

    <p><strong>سنة الميلاد:</strong> ${martyr.birth}</p>

    <p><strong>تاريخ الاستشهاد:</strong> ${martyr.date}</p>

    <p>${martyr.story}</p>

    <br>

    <a href="martyrs.html" class="back-btn">
        رجوع
    </a>

    `;

} else {

    details.innerHTML = `
        <h2>الشهيد غير موجود</h2>

        
    `;

}