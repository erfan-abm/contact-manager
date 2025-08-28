
const form = document.querySelector(".contact-form")
const nameInput =document.querySelector(".name")
const emailInput = document.querySelector(".email")
const numberInput = document.querySelector(".number")
const searchInput = document.querySelector(".search-input")
const contactListInput = document.querySelector(".contact-list")
let contacts = JSON.parse(localStorage.getItem("contacts")) || []

function saveLocal() {
    localStorage.setItem("contacts" , JSON.stringify(contacts));
} 

form.addEventListener("submit" , (e) => {
   e.preventDefault();

   const contact = {
    name : nameInput.value.trim(),
    number : numberInput.value.trim(),
    email :  emailInput.value.trim(),
   };

   contacts.push(contact);
   saveLocal();
   renderContacts();
   form.reset();
  
});

function renderContacts (){
    contactListInput.innerHTML = "";

    const query = 
    searchInput.value.trim().toLowerCase();

    const filterContact = contacts.filter(c=>
        c.name.toLowerCase().includes(query)
    );

    filterContact.forEach((c,index) => {
        const div = document.createElement("div");
        div.className = "contact";

        div.innerHTML = `<p> <strong>${c.name}</strong> - ${c.number} - ${c.email}</p>
        <button onclick ="deleteContact(${index})">حذف</button>`;

        contactListInput.appendChild(div);
    });
}

function deleteContact(index){
    contacts.splice(index,1);
    saveLocal();
    renderContacts();
}

searchInput.addEventListener("input",()=>{
    renderContacts();
});

renderContacts();
