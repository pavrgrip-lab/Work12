// Добавить и стилизовать див с событием клик, при клике увеличиваем его ширину и высоту на 15px
// Добавить див с событием двойного клика. Написать функцию, которая будет запускаться при двойном клике и выводить в консоль данные, что есть внутри этого дива (написать произвольные данные внутри div)
// Добавить картинку и при клике по ней заменять картинку на 2

let a = document.querySelector(".click")
let b = document.querySelector(".click2")
let c = document.querySelector(".img")
//1

a.onclick = function () {
    let d = 15 
    let width = a.offsetWidth
    let height = a.offsetHeight 
    a.style.width =  width + d + "px"
    a.style.height =  height + d + "px"
 
}
//2 
b.ondblclick = function( ) {
    console.log(b)
}
//3
c.onclick = function(){
    c.innerHTML = 2
}