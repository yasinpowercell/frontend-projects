let $ = document
let iconeMenuElem = $.querySelector(".icone-menu")
let ulElem = $.querySelector(".ul-header")
let iconeCloseElem = $.querySelector(".icone-times")


iconeMenuElem.addEventListener("click" , function(){
    iconeMenuElem.classList.add("hide")
    iconeCloseElem.classList.add("show")
    ulElem.classList.add("active")
})

iconeCloseElem.addEventListener("click", function(){
    iconeMenuElem.classList.remove("hide")
    iconeCloseElem.classList.remove("show")
    ulElem.classList.remove("active")
})

$.body.addEventListener("keyup" ,function(event){
    if(event.key === "Escape"){
        iconeMenuElem.classList.remove("hide")
        iconeCloseElem.classList.remove("show")
        ulElem.classList.remove("active")
    }
})

$.addEventListener("click", function(event){

    if(
        ulElem.classList.contains("active") &&
        !ulElem.contains(event.target) &&
        !iconeMenuElem.contains(event.target)
    ){

        iconeMenuElem.classList.remove("hide")
        iconeCloseElem.classList.remove("show")
        ulElem.classList.remove("active")

    }

})