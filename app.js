import { results } from "./data.js";
const img = document.querySelector(".first-img");
const imgSection = document.getElementById("images-list");
img.setAttribute(
  "src",
  "https://fastly.picsum.photos/id/534/1000/800.jpg?hmac=tFbU1nZ2RnQNroI_ToBhH-LFB8KNjyWoc3bVv5G9Wkw"
);
function renderImg() {
  return results
    .map((el) => {
      return `<div class="card flex flex-col max-w-[500px] h-[500px] justify-between">
  <div class="card-header">
    <img
      class="card-img w-full object-cover h-[300px]"
      alt="${el.title}"
      src="${el.webImage.url}"
    />
    <h2 class="font-bold text-[18px]">${el.title}</h2>
    <p class="invisible">${el.longTitle}</p>
  </div>
  <div class="card-footer flex gap-2">
    <button class="seemore-btn bg-green-400 px-3 py-2 cursor-pointer">see more details</button>
    <button class="remove-btn bg-red-400 px-3 py-2 cursor-pointer">remove card</button>
  </div>
</div>`;
    })
    .join("");
}

imgSection.innerHTML = renderImg();
const seemoreBtn = document.querySelectorAll(".seemore-btn");
const removeBtn = document.querySelectorAll(".remove-btn");
const paragraph = imgSection.querySelectorAll(".card p");
const cards = imgSection.querySelectorAll(".card");

seemoreBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    paragraph.forEach((el) => {
      el.classList.toggle("invisible");
      console.log(el);
    });
  });
});

removeBtn.forEach((el) => {
  el.addEventListener("click", () => {
    cards.forEach((el) => {
      el.classList.toggle("invisible");
      console.log(el);
    });
  });
});
