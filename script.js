const input = document.querySelector(".inputBox")

function value(val){
    input.value += val
}

function clearData(){
    input.value=" "
}

function calculate(){
    input.value = eval(input.value)
}

function deleteDigit(){
    input.value = input.value.slice(0,-1)
}

