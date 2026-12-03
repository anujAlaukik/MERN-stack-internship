const loginPage = document.querySelector('.loginUi')
const registerPage = document.querySelector('.registerUi')

const createAccount = document.querySelector('#createAcc-link')
const haveAccount = document.querySelector('#login-link')

registerPage.style.display = "none"

createAccount.addEventListener("click",(e) => {
    registerPage.style.display = "flex"
    loginPage.style.display = "none"
})

haveAccount.addEventListener("click",(e) => {
    loginPage.style.display = "flex"
    registerPage.style.display = "none"
})