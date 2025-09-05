let img1 = document.querySelector("#imgbox1");
let img2 = document.querySelector("#imgbox2")
let img3 = document.querySelector("#imgbox3")
let img4 = document.querySelector("#imgbox4")
let nextbtn = document.querySelector(".next")
let prevbtn = document.querySelector(".prev")
let imgarr = [img1,img2,img3,img4]

let imgselector = 0;


prevbtn.addEventListener("click", () => {
    imgselector--
    console.log(imgselector)
    reset()
    switch (imgselector) {
    case 0:
        imgarr[0].style.display = ""
imgarr[1].style.display = "none"
imgarr[2].style.display = "none"
imgarr[3].style.display = "none"
        break;
    case 1:
        imgarr[0].style.display = "none"
imgarr[1].style.display = ""
imgarr[2].style.display = "none"
imgarr[3].style.display = "none"
        break
    case 2:fr
        imgarr[0].style.display = "none"
imgarr[1].style.display = "none"
imgarr[2].style.display = ""
imgarr[3].style.display = "none"
        break
    case 3:
        imgarr[0].style.display = "none"
imgarr[1].style.display = "none"
imgarr[2].style.display = "none"
imgarr[3].style.display = ""

        break
    default:
        
        break;}

    function reset() {
    if (imgselector == -1) {
        imgselector = 3;
    }
    
}



        console.log(imgselector)
})

nextbtn.addEventListener("click", e => {
    imgselector += 1
    console.log(imgselector)
    reset()
    switch (imgselector) {
    case 0:
        imgarr[0].style.display = ""
imgarr[1].style.display = "none"
imgarr[2].style.display = "none"
imgarr[3].style.display = "none"
        break;
    case 1:
        imgarr[0].style.display = "none"
imgarr[1].style.display = ""
imgarr[2].style.display = "none"
imgarr[3].style.display = "none"
        break
    case 2:
        imgarr[0].style.display = "none"
imgarr[1].style.display = "none"
imgarr[2].style.display = ""
imgarr[3].style.display = "none"
        break
    case 3:
        imgarr[0].style.display = "none"
imgarr[1].style.display = "none"
imgarr[2].style.display = "none"
imgarr[3].style.display = ""

        break
    default:
        
        break;}

    function reset() {
    if (imgselector == 4) {
        imgselector = 0;
    }
    
}



        console.log(imgselector)
})







