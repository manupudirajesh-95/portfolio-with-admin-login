let controlOfAdminLogin = document.getElementById("admin-login");

function showAdminLogin() {
  controlOfAdminLogin.style.display = "block";
}



let controlOfThemeBtn = document.getElementById("switch-theme");

controlOfThemeBtn.addEventListener('click', function(){
document.body.classList.toggle("dark-theme");
});

let controlOfAdminForm = document.getElementById("admin-form");

controlOfAdminForm.addEventListener('submit', function(e){
  e.preventDefault();
  let storedUsername = "Rajesh";
  let storedPassword =  "Raj@2004";
  
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  
  
  if (storedUsername == username && storedPassword == password) {
    alert("Welcome Admin!");
    
    document.getElementById("admin-login").style.display = "none";
    document.getElementById("user-responses").style.display = "block";
    

    displayUserMessages();
  }
  else {
    alert("Access denied!!");
  }
});


let controlOfContactmeForm = document.getElementById("contact-me-form");

 controlOfContactmeForm.addEventListener('submit', function(e){
   e.preventDefault();
   
   let name = document.getElementById("name").value;
   let email = document.getElementById("email").value;
   let message = document.getElementById("msg").value;
   let date = new Date().toLocaleString(); 
   let response = {
     
     name, email, message, date
   }
   console.log(response);
   
   let DummyDatabase = JSON.parse(localStorage.getItem('tempDB')) || [ ];
   
   
   console.log(DummyDatabase);
   
   DummyDatabase.push(response)
   
   console.log(DummyDatabase);
   
   
   localStorage.setItem('tempDB', JSON.stringify(DummyDatabase));
   
   alert("Thank you for your message, will get back to you shortly!");
   this.reset();
 });


function displayUserMessages()
{

  
  let controlOfUSerMessages = document.getElementById("users-messages");
  
  let DummyDatabase = JSON.parse(localStorage.getItem("tempDB")) || [ ];
  
  DummyDatabase.forEach(response=>{
    let responseElement = document.createElement('div');
    
    responseElement.innerHTML =
    `<p> Name : ${response.name}</p>
    <p> Email : ${response.email}</p>
    <p> Message : ${response.message}</p>
    <p> Date : ${response.date}</p>
    <hr/>
    `
    controlOfUSerMessages.append(responseElement);
    
  })
}