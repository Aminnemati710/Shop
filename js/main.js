let mainImage = document.querySelector(".mainImage>img");
let images = document.querySelectorAll(".images>div>img");
console.log(images);
images.forEach((image) => {
  image.addEventListener("click", function () {
    let imgSrc = image.getAttribute("src");
    let mainSrc = mainImage.getAttribute("src");
    image.setAttribute("src", mainSrc);
    mainImage.setAttribute("src", imgSrc);
  });
});
