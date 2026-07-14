let martyrs = JSON.parse(localStorage.getItem("martyrs")) || [];

let editId = null;
let imageData = "";


function saveData(){

    localStorage.setItem(
        "martyrs",
        JSON.stringify(martyrs)
    );

}




function addMartyr(){


let martyr = {


id: editId ? editId : Date.now(),

name: document.getElementById("name").value,

birth: document.getElementById("birth").value,

date: document.getElementById("date").value,




image: imageData,

story: document.getElementById("story").value


};



if(editId){

    martyrs = martyrs.map(item =>

        item.id === editId ? martyr : item

    );


    editId = null;


}else{


    martyrs.push(martyr);


}



saveData();


clearForm();


showMartyrs();


alert("تم الحفظ بنجاح");


}





function showMartyrs(){


let list = document.getElementById("list");


list.innerHTML="";



martyrs.forEach(m=>{


list.innerHTML += `


<div class="admin-card">


<img src="${m.image}">


<h3>${m.name}</h3>


<p>${m.date}</p>


<button onclick="editMartyr(${m.id})">

تعديل

</button>



<button onclick="deleteMartyr(${m.id})">

حذف

</button>



</div>


`;



});



}





function editMartyr(id){


let martyr = martyrs.find(
m => m.id === id
);



document.getElementById("name").value =
martyr.name;


document.getElementById("birth").value =
martyr.birth;


document.getElementById("date").value =
martyr.date;


document.getElementById("image").value =
martyr.image;


document.getElementById("story").value =
martyr.story;

imageData = martyr.image;

document.getElementById("preview").src =
martyr.image;



editId = id;


window.scrollTo(0,0);


}






function deleteMartyr(id){


martyrs =
martyrs.filter(
m => m.id !== id
);



saveData();


showMartyrs();


}





function clearForm(){


document.getElementById("name").value="";

document.getElementById("birth").value="";

document.getElementById("date").value="";

document.getElementById("image").value="";

document.getElementById("story").value="";


}




showMartyrs();


document.getElementById("imageFile")
.addEventListener("change", function(){

    const file = this.files[0];

    if(file){

        const reader = new FileReader();


        reader.onload = function(e){

            imageData = e.target.result;


            document.getElementById("preview").src = imageData;

        }


        reader.readAsDataURL(file);

    }

});