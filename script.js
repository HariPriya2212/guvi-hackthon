function addTask() {
  let task = document.getElementById("task").value;
  let li = document.createElement("li");
  li.textContent = task;
  li.onclick = function () {
    this.remove();
  };
  document.getElementById("list").appendChild(li);
}