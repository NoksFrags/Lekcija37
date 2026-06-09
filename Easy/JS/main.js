let questions = document.querySelectorAll(".question");

for (let i = 0; i < questions.length; i++) {
    questions[i].addEventListener("click", function () {
        this.nextElementSibling.classList.toggle("show");
    });
}