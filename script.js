const activity = document.getElementById("activity");
const title = document.getElementById("title");
const activityBtn = document.getElementById("get-activity");

activityBtn.addEventListener("click", function () {
  fetch("https://apis.scrimba.com/bored/api/activity")
    .then((response) => response.json())
    .then((data) => {
      activity.textContent = `${data.activity}`;
      title.textContent = "🥳Croc is Happy!💪";
      document.body.classList.add("fun");
    });
});
