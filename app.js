let all=document.querySelector("#all")
all.addEventListener("click",()=>{
    all.style.color="blue"
    packaging.style.color="black"
    mockup.style.color="black"
    typography.style.color="black"
    photography.style.color="black"
})
let packaging=document.querySelector("#packaging")
packaging.addEventListener("click",()=>{
    packaging.style.color="blue"
    all.style.color="black"
    mockup.style.color="black"
    typography.style.color="black"
    photography.style.color="black"
})
let  mockup=document.querySelector("#mockup")
mockup.addEventListener("click",()=>{
    mockup.style.color="blue"
    all.style.color="black"
    packaging.style.color="black"
    typography.style.color="black"
    photography.style.color="black"
})
let  typography=document.querySelector("#typography")
typography.addEventListener("click",()=>{
    typography.style.color="blue"
    all.style.color="black"
     mockup.style.color="black"
    packaging.style.color="black"
    photography.style.color="black"
})
let  photography=document.querySelector("#photography")
photography.addEventListener("click",()=>{
    photography.style.color="blue"
    all.style.color="black"
     mockup.style.color="black"
    typography.style.color="black"
    packaging.style.color="black"
})