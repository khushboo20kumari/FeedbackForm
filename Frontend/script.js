const nameInput = document.getElementById("name");
const ratingInput = document.getElementById("rating");
const commentInput = document.getElementById("comment");
const feedbackForm = document.getElementById("feedbackForm");

feedbackForm.addEventListener("submit", function (e) {
  e.preventDefault();

  fetch("http://localhost:5000/feedback", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: nameInput.value,
      rating: ratingInput.value,
      comment: commentInput.value,
    }),
  })
    .then(res => res.json())
    .then(() => {
      alert("Feedback submitted successfully!");
      feedbackForm.reset();
    })
    .catch(err => {
      console.error("Error:", err);
      alert("Something went wrong");
    });
});
