

console.log("Quiz loaded");

let activeStep = 1;
const totalSteps = 6;

let latestAnswer = false;
let currentQuestion = 1;


const answerMessages = {

    1: {
        success:
            "Korrekt! Kvinder med laktoseintolerance kan godt bruge LadyBalance, fordi laktosen virker lokalt i underlivet som næring til egne mælkesyrebakterier.",
        error:
            "Ikke korrekt. LadyBalance virker lokalt, så kvinder med laktoseintolerance kan godt anvende produkterne."
    },

    2: {
        success:
            "Godt svar! Antibiotika kan påvirke den naturlige bakteriebalance og dermed det vaginale miljø.",
        error:
            "Forkert. Antibiotika kan påvirke kroppens naturlige mikrobiom og skabe ubalance."
    },

    3: {
        success:
            "Korrekt! Tørhed er almindeligt i overgangsalderen på grund af hormonelle ændringer.",
        error:
            "Ikke korrekt. Vaginal tørhed er et almindeligt symptom i overgangsalderen."
    },

    4: {
        success:
            "Godt svar! LadyBalance arbejder med at understøtte kroppens naturlige balance.",
        error:
            "Forkert. LadyBalance er hverken prævention eller antibiotika."
    },

    5: {
        success:
            "Perfekt! God rådgivning starter altid med at forstå kundens behov.",
        error:
            "Ikke korrekt. Professionel vejledning skal tilpasses den enkelte kunde."
    },

    
6: {
    success:
        "Korrekt! LadyBalance tilbyder gratis undervisning til apotekspersonale. Formålet er at styrke den faglige viden om vaginal sundhed og LadyBalance-produkterne.",

    error:
        "Ikke korrekt. Undervisningen hos LadyBalance er gratis og kræver hverken betaling eller et eksisterende forhandlerskab."
}
}



window.addEventListener("DOMContentLoaded", initQuiz);


function initQuiz() {

    const introSection = document.getElementById("introSection");
    const quizArea = document.getElementById("quizArea");

    const beginQuiz = document.getElementById("beginQuiz");

    const feedbackOverlay = document.getElementById("feedbackOverlay");
    const feedbackButton = document.getElementById("feedbackButton");


    beginQuiz.addEventListener("click", () => {

        introSection.classList.add("hide");
        quizArea.classList.remove("hide");

        activeStep = 1;

        showQuestion(activeStep);
        updateProgress();

    });


    const answerButtons = document.querySelectorAll(
        ".question-screen .button"
    );


    answerButtons.forEach(button => {

        if (button.dataset.correct !== undefined) {

            button.addEventListener("click", () => {

                const stepNumber = Number(
                    button.closest(".question-screen").dataset.step
                );

                const isCorrect =
                    button.dataset.correct === "true";

                latestAnswer = isCorrect;
                currentQuestion = stepNumber;

                showFeedback(isCorrect, stepNumber);

            });

        }

    });


    feedbackButton.addEventListener("click", () => {

        feedbackOverlay.classList.add("hide");

        if (latestAnswer) {

            if (currentQuestion < totalSteps) {

                activeStep = currentQuestion + 1;

                showQuestion(activeStep);
                updateProgress();

            } else {

                activeStep = 7;

                showQuestion(activeStep);

            }

        } else {

            showQuestion(currentQuestion);

        }

    });

}


/* Vis aktiv situation */

function showQuestion(stepNumber) {

    const screens =
        document.querySelectorAll(".question-screen");

    screens.forEach(screen => {

        const currentStep =
            Number(screen.dataset.step);

        if (currentStep === stepNumber) {

            screen.classList.add("active");

        } else {

            screen.classList.remove("active");

        }

    });

}


/* Feedback */

function showFeedback(isCorrect, stepNumber) {

    const feedbackOverlay =
        document.getElementById("feedbackOverlay");

    const feedbackImage =
        document.getElementById("feedbackImage");

    const feedbackText =
        document.getElementById("feedbackText");

    const feedbackButton =
        document.getElementById("feedbackButton");


    if (isCorrect) {

        feedbackText.textContent =
            answerMessages[stepNumber].success;

        feedbackImage.src = "img/right.png";

    } else {

        feedbackText.textContent =
            answerMessages[stepNumber].error;

        feedbackImage.src = "img/wrong.png";

    }


    if (isCorrect) {

        if (stepNumber === totalSteps) {

            feedbackButton.textContent = "Afslut";

        } else {

            feedbackButton.textContent = "Videre";

        }

    } else {

        feedbackButton.textContent = "Prøv igen";

    }


    feedbackOverlay.classList.remove("hide");

}


/* Progress bar */

function updateProgress() {

    const widthValue =
        (activeStep / totalSteps) * 100;

    const bars =
        document.querySelectorAll(".progress-bar__active");

    bars.forEach(bar => {

        bar.style.width = widthValue + "%";

    });


    const texts =
        document.querySelectorAll(".progress-info");

    texts.forEach(text => {

        text.textContent =
    `Spørgsmål ${activeStep} af ${totalSteps}`;
    });

}

