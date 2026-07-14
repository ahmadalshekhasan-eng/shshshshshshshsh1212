let martyrs =
JSON.parse(localStorage.getItem("martyrs")) || [];



if(martyrs.length > 0){


document.getElementById("martyrs-count").textContent =
martyrs.length;


}

else{


fetch("data/martyrs.json")

.then(response => response.json())

.then(data=>{


localStorage.setItem(
"martyrs",
JSON.stringify(data)
);


document.getElementById("martyrs-count").textContent =
data.length;


});


}