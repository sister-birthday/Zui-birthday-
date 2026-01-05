const giftBox = document.getElementById("giftBox");
const video = document.getElementById("treeVideo");
const finalGift = document.getElementById("finalGift");
const sister = document.getElementById("sisterPic");
const text = document.getElementById("textBox");

giftBox.addEventListener("click", () => {
  giftBox.style.display = "none";
  video.style.display = "block";
  video.play();
});

video.addEventListener("ended", () => {
  video.style.display = "none";
  finalGift.style.display = "block";

  setTimeout(() => {
    sister.style.display = "block";
    text.style.display = "block";
  }, 800);
});
