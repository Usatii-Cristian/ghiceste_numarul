let start=document.getElementById("start")
let button=document.getElementById("button_ghiceste")
let input=document.querySelector("input")
let loading=document.getElementById("cerc")
let div=document.getElementById("div")
let peul=document.getElementById("peul")
let salvareNumar
let secret

start.addEventListener("click", ()=>{
    salvareNumar=prompt("Introdu un numar aleatoriu:")
    if (isNaN(Number(salvareNumar))){
        alert("Nu ai voie sa introduci astfel de caractere")
        return
    }
    if(!salvareNumar){
        return
    }
    secret=Math.floor(Math.random()*Number(salvareNumar))
    console.log(secret)
    start.style.display="none"
    button.style.display="block"
    input.style.display="block"
    input.placeholder=`0-${salvareNumar}`
})
button.addEventListener("click", ()=>{
    if (isNaN(Number(input.value))){
        input.value=""
        return
    }
    if (!input.value){
        return
    }
    if (input.value<secret){
        cerc.style.display="block"
        input.style.display="none"
        button.style.display="none"
        setTimeout(() => {
            peul.style.display="block"
            cerc.style.display="none"
            peul.textContent=`${input.value} < secret`
            div.style.backgroundColor="rgba(255,0,0,0.7)"
            setTimeout(() => {
                div.style.backgroundColor="rgba(0, 0, 0, 0.5)"
                button.style.display="block"
                input.style.display="block"
                peul.style.display="none"
                input.value=""
            }, 2000);
        }, 2000);
    }
    else if (input.value>secret){
        cerc.style.display="block"
        input.style.display="none"
        button.style.display="none"
        setTimeout(() => {
            peul.style.display="block"
            cerc.style.display="none"
            peul.textContent=`${input.value} > secret`
            div.style.backgroundColor="rgba(255,0,0,0.7)"
            setTimeout(() => {
                div.style.backgroundColor="rgba(0, 0, 0, 0.5)"
                button.style.display="block"
                input.style.display="block"
                peul.style.display="none"
                input.value=""
            }, 2000);
        }, 2000);
    }
    else if (input.value=secret){
        cerc.style.display="block"
        input.style.display="none"
        button.style.display="none"
        setTimeout(() => {
            peul.style.display="block"
            cerc.style.display="none"
            peul.textContent="Ai ghicit"
            div.style.backgroundColor="rgba(0,255,0,0.7)"
            setTimeout(() => {
                div.style.backgroundColor="rgba(0, 0, 0, 0.5)"
                button.style.display="none"
                input.style.display="none"
                start.style.display="block"
                peul.style.display="none"
                input.value=""
                alert("Jocul s-a resetat")
            }, 2000);
        }, 2000);
    }
})