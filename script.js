let questionNumber = 1;

function answerYes() {

    questionNumber++;

    if (questionNumber === 2) {

        document.getElementById("question").textContent =
            "Nag eenjoy ka po ba pag tayo lang together? 🥰";

        document.getElementById("subtext").textContent =
            "I knew it naman na ihh haha ❤️";

        document.querySelector(".question-number").textContent =
            "kwestyon twu";
    }

    else if (questionNumber === 3) {

        document.getElementById("question").textContent =
            "Am I your best man ? 💕";

        document.getElementById("subtext").textContent =
            "Choose carefully... 😏";

        document.querySelector(".question-number").textContent =
            "kweeessstyoonn tri";
    }

    else if (questionNumber === 4) {

        document.getElementById("question").textContent =
            "love mo padin bako if naging pagong ako haha? 🥺❤️";

        document.getElementById("subtext").textContent =
            "This one is important...";

        document.querySelector(".question-number").textContent =
            "finaaaall na haha";
    }

    else {

        document.querySelector(".quiz").innerHTML = `

           <div class="royal">
    <img
        src="https://i.pinimg.com/736x/35/d4/f8/35d4f85ff73e6fd7a02300f5ef861251.jpg"
        alt="royal"
    >
</div>

            <p class="question-number">
               eto yung royal mo mwa AHHAHHA
            </p>

            <h1>
                I Love You ❤️
            </h1>

            <p id="subtext">
                Thank you for answering my little questions.
                I hope we make many more memories together. 🥰
            </p>

        `;
    }
}

function answerNo() {

    document.getElementById("subtext").textContent =
        "Hmmmm... 😭 Try again?";

}
const noButton = document.getElementById("noButton");

noButton.addEventListener("mouseenter", function () {

    const maxX = window.innerWidth - noButton.offsetWidth - 20;
    const maxY = window.innerHeight - noButton.offsetHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noButton.style.position = "fixed";

    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";

});