console.log(btn1);

const btnOne = document.getElementById("btn1");
const btnCenter = document.getElementById("btncenter");
const btnTwo = document.getElementById("btn2");
const content = document.getElementById("content");
let sum = 0;
btnOne.addEventListener("click", () => {
  sum = sum - 1;
  content.textContent = sum;
  if (sum < 0) {
    content.style.color = "red";
  }
});
btnCenter.addEventListener("click", () => {
  sum = 0;
  content.textContent = sum;
  if (sum == 0) {
    content.style.color = "black";
  }
});
btnTwo.addEventListener("click", () => {
  sum = sum + 1;
  content.textContent = sum;
  if (sum > 0) {
    content.style.color = "green";
  }
});
