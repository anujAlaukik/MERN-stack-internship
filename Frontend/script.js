const loginPage = document.querySelector('.loginUi')
const registerPage = document.querySelector('.registerUi')
const createAccount = document.querySelector('#createAcc-link')
const haveAccount = document.querySelector('#login-link')


const formSubmitBtn = document.querySelector('#submit-btn');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const alertMessage = document.querySelector('#pAlert') 

const loginBtn = document.querySelector('.login-btn')
const userEmail = document.querySelector('#userEmail')
const userPass = document.querySelector('#userPass')
const loginMessage = document.querySelector('#loginMessage')

registerPage.style.display = "none"
createAccount.addEventListener("click",(e) => {
    registerPage.style.display = "flex"
    loginPage.style.display = "none"
})

haveAccount.addEventListener("click",(e) => {
    loginPage.style.display = "flex"
    registerPage.style.display = "none"
})

formSubmitBtn.addEventListener("click",()=>{
    const enteredEmail = document.querySelector('#enterEmail').value.trim();
    const enteredPass = document.querySelector('#pass').value;
    const confirmPass = document.querySelector('#confirm-pass').value;

    alertMessage.innerHTML = ""
    if(emailPattern.test(enteredEmail) && enteredPass.length >= 6 && enteredPass === confirmPass){
        const p = document.createElement("p");
        p.textContent = "Valid user"
        alertMessage.appendChild(p)
        alertMessage.style.color = "green";
    }
    else{
        const p = document.createElement("p");
        p.textContent = "Invalid user"
        alertMessage.appendChild(p)
        alertMessage.style.color = "red";
    }
    console.log("Email:", enteredEmail);
    console.log("Password:", enteredPass);
    console.log("Confirm Password:", confirmPass);
})

loginBtn.addEventListener('click',()=>{
    const userEmailValue = userEmail.value.trim();
    const userPassValue = userPass.value;
    loginMessage.innerHTML = ""
    if(emailPattern.test(userEmailValue) && userPassValue.length >= 6){
        const p = document.createElement("p");
        p.textContent = "Valid user"
        loginMessage.appendChild(p)
        loginMessage.style.color = "green";
    }
    else{
        const p = document.createElement("p");
        p.textContent = "Invalid user"
        loginMessage.appendChild(p)
        loginMessage.style.color = "red";
    }
    console.log("email : ",userEmailValue);
    console.log("password : ",userPassValue);
    
})
