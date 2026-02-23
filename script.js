const steps = [
    document.getElementById('step1'),
    document.getElementById('step2'),
    document.getElementById('step3'),
    document.getElementById('step4')
];
const startBtn = document.getElementById('startBtn');
const stepDurationInput = document.getElementById('stepDuration');

startBtn.addEventListener('click', () => {
    const duration = parseInt(stepDurationInput.value) || 1000;
    let currentStep = 0;

    function animateStep() {
        if (currentStep > 0) steps[currentStep - 1].classList.remove('active');
        if (currentStep < steps.length) {
            steps[currentStep].classList.add('active');
            currentStep++;
            setTimeout(animateStep, duration);
        }
    }

    animateStep();
});