const gallery =
document.getElementById("gallery-container");



const martyrs =
JSON.parse(localStorage.getItem("martyrs")) || [];



// إضافة صورة القرية

gallery.innerHTML += `

<img src="images/village.jpg">

`;




// إضافة صور الشهداء

martyrs.forEach(martyr => {


gallery.innerHTML += `


<img src="${martyr.image}" 
alt="${martyr.name}">


`;


});
