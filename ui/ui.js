// ui.js

export function initModal() {

    let plus = document.getElementById("plus");
    let overlay = document.getElementById("overlay");

    plus.onclick = function(){
        overlay.classList.add("active");
    }

    overlay.onclick = function(e){
        if(e.target === overlay){
           
        }
    }
}
let arr = [];
if(localStorage.getItem('todo')){
    arr = JSON.parse(localStorage.getItem('todo'))
    showData();
}
export function AddData(){

    
        let button = document.getElementById('button');
        let input_text = document.getElementById('input_text');
        let input_number = document.getElementById('input_number');
    button.onclick = function(e){
        e.preventDefault();
        if(input_text.value === '' || input_number.value === ''){
            return;
        }
        else{
            let objet = {
                name_of_task : input_text.value,
                delai_of_task : input_number.value,
            }
            arr.push(objet);
            localStorage.setItem('todo' , JSON.stringify(arr))
            showData();
            ClearData();
        }
        }
}
export function showData(){
    let table = '';
    for (let i = 0 ; i <arr.length ; i++){
        table += `
        <section class="container">
            <div  class = "back" data-index="${i}">
                <i class="fa-solid fa-xmark"></i>
            </div>
            <h2 id ="h2">${arr[i].name_of_task}<i class="fa-solid fa-calendar-days"></i></h2>
            <div class = "favorits">
            <p id ="time">${arr[i].delai_of_task} <span>jour</span></p>
            <i class="fa-solid fa-heart heart"></i>
            </div>
            <div class="buttons">
                <button id="Update">Update</button>
                <div id = "icon_Check">
                <button  class ="Done">Done <i class="fa-regular fa-circle-check check"></i></button>
                </div>
            </div>
        </section>
        `;
    }
    document.getElementById('baliz').innerHTML = table;
    document.getElementById('overlay').classList.remove('active');
        // ✅ Event delegation
    let allIcons = document.querySelectorAll(".back");
    allIcons.forEach(icon => {
        icon.addEventListener('click', function(){
            let index = this.getAttribute('data-index');
            arr.splice(index,1);
            localStorage.setItem('todo', JSON.stringify(arr));
            showData(); // تعاود render
        });
    });
}
document.getElementById('baliz').addEventListener('click', function(e){
    if(e.target.classList.contains('heart')){
        e.target.classList.toggle('green');
    }
});
document.getElementById('baliz').addEventListener('click', function(i){
    if(i.target.classList.contains('Done')){
        i.target.classList.toggle('done');
        check.style.display = 'block';
    }
});
function ClearData(){
    input_number.value = '';
    input_text.value = '';
}

export function ChekTask(){
    let icon_Check = document.getElementById('Done');
    icon_Check.onclick = function(){
    icon_Check.classList.toggle('color');
   }
}

function SearchTask(value){
    let table = '';
    for (let i = 0 ; i < arr.length ; i++){
        if(arr[i].name_of_task.toLowerCase().includes(value)){
        table += `
         <section class="container">
            <div  class = "back" data-index="${i}">
                <i class="fa-solid fa-xmark"></i>
            </div>
            <h2 id ="h2">${arr[i].name_of_task}<i class="fa-solid fa-calendar-days"></i></h2>
            <div class = "favorits">
            <p id ="time">${arr[i].delai_of_task} <span>jour</span></p>
            <i class="fa-solid fa-heart heart"></i>
            </div>
            <div class="buttons">
                <button id="Update">Update</button>
                <div id = "icon_Check">
                <button  class ="Done">Done <i class="fa-regular fa-circle-check check"></i></button>
                </div>
            </div>
        </section>
        `;
        }
    }
    document.getElementById('baliz').innerHTML = table;

}
let input = document.getElementById('input');

input.onkeyup = function(){
    let value = input.value.toLowerCase();
    if(input.value === ''){
        showData();
    }else{
        SearchTask(value)
    }
}
let overlay = document.getElementById("overlay");
let xmark = document.getElementById('xmark');
xmark.onclick = function(e){
    e.preventDefault();
    overlay.classList.remove("active");
}
