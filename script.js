let increment = document.getElementById('increment')
let decrement = document.getElementById('decrement')
let reset = document.getElementById('clear')
let countSpan = document.getElementById('count')
let warningText = document.getElementById('warning')
let counter = 0


function updateVisibility(){
    countSpan.textContent = counter
    if(counter === 0){
        reset.style.display = 'none'
    }else{
        reset.style.display = 'inline-block'
    }
}

increment.addEventListener('click', ()=>{
    counter++
    warningText.style.display = 'none'
    updateVisibility()
})

decrement.addEventListener('click', ()=>{
    if(counter === 0){
        warningText.style.display = "block"
        return;
    }
        counter-- ;
        updateVisibility()
})

reset.addEventListener('click', ()=>{
    counter = 0
    reset.style.display = 'none'
    updateVisibility()
})

