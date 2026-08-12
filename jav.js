function initializeGallery() {

  const images = document.querySelectorAll(".preview");

  for (let i = 0; i < images.length; i++) {
   
    images[i].setAttribute("tabindex", "0");
    
  }
}


function upDate(previewPic) {


  const displayBox = document.getElementById("image");

  
  displayBox.style.backgroundImage = `url('${previewPic.src}')`;
  displayBox.innerHTML = previewPic.alt;
}


function unDo() {


  const displayBox = document.getElementById("image");


  displayBox.style.backgroundImage = "url('')";
  displayBox.innerHTML = "click or tab";
}
