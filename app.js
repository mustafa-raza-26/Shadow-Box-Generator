let hlength = document.getElementById('hlength')
let vlength = document.getElementById('vlength')
let blength = document.getElementById('blength')
let box_Color = document.getElementById('color')
let shadow_Color = document.getElementById('shadow')
let box = document.getElementById('box')


hlength.addEventListener('change', function(){
    box.style.boxShadow = `${hlength.value}px ${20}px ${2}px ${shadow_Color.value}`
    console.log(hlength.value);
    let display = document.getElementById('hvalue')
    display.innerText = hlength.value+" px"
})

vlength.addEventListener('change', function(){
    box.style.boxShadow = `${hlength.value}px ${vlength.value}px ${2}px ${shadow_Color.value}`
    console.log(vlength.value);
    let display = document.getElementById('fvalue')
    display.innerText = vlength.value+" px"
})

blength.addEventListener('change', function() {
    box.style.boxShadow = `${hlength.value}px ${vlength.value}px ${blength.value}px ${shadow_Color.value}`
    console.log(blength.value);
    let display = document.getElementById('bvalue')
    display.innerText = blength.value+" px"
})

box_Color.addEventListener('change', function() {
    box.style.backgroundColor = `${box_Color.value}`
    console.log(box_Color.value);
    let display = document.getElementById('cvalue')
    display.innerText = box_Color.value
})

shadow_Color.addEventListener('change', function() {
    box.style.boxShadow = `${hlength.value}px ${vlength.value}px ${blength.value}px ${shadow_Color.value}`
    console.log(shadow_Color.value);
    let display = document.getElementById('shvalue')
    display.innerText = shadow_Color.value
})

