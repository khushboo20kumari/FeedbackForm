document.addEventListener("DOMContentLoaded", () => {

    const feedbackList = document.getElementById('feedbackList');
    function fetchFeedback() {
        fetch("http://localhost:5000/AllFeedback")
            .then(res => res.json())
            .then(data => {
                feedbackList.innerHTML = '';
                data.forEach(feedback => {
                    const feedbackCard = document.createElement('div');
                    feedbackCard.className = 'feedback-card';
                    feedbackCard.innerHTML = `
                <h3>${feedback.name}</h3>
                <p>Rating: ${feedback.rating}</p>
                <p>Comment: ${feedback.comment}</p>
            `;
                    feedbackList.appendChild(feedbackCard);
                });
            })
            .catch(err => {
                console.error('Error fetching feedback:', err);
            });
    }
    fetchFeedback();
});