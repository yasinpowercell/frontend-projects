let $ = document
let iconMenuElem = $.querySelector(".menu-icon")
let closeIconElem = $.querySelector(".close-icon")
let ulItemElem = $.querySelector(".item")

iconMenuElem.addEventListener("click" , function(){
    iconMenuElem.classList.add("hide")
    closeIconElem.classList.add("show")
    ulItemElem.classList.add("active")
})

closeIconElem.addEventListener("click" , function(){
    iconMenuElem.classList.remove("hide")
    closeIconElem.classList.remove("show")
    ulItemElem.classList.remove("active")
})

$.body.addEventListener("keyup" , function(event){
    if(event.key === "Escape"){
        iconMenuElem.classList.remove("hide")
        closeIconElem.classList.remove("show")
        ulItemElem.classList.remove("active")
    }
})

$.addEventListener("click", function(event){

    if(
        ulItemElem.classList.contains("active") &&
        !ulItemElem.contains(event.target) &&
        !iconMenuElem.contains(event.target)
    ){

        iconMenuElem.classList.remove("hide")
        closeIconElem.classList.remove("show")
        ulItemElem.classList.remove("active")

    }

})