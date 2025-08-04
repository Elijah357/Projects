document.addEventListener('DOMContentLoaded', function () {
    const toggleAuthMode = document.getElementById('toggleAuthMode');
    const authForm = document.getElementById('authForm');
    const nameGroup = document.querySelector('.name-group');
    const confirmPasswordGroup = document.querySelector('.confirm-password-group');
    const termsGroup = document.querySelector('.terms-group');
    const submitButton = document.querySelector('.submit-button');
    const authTitle = document.querySelector('.auth-title');
    const authSubtitle = document.querySelector('.auth-subtitle');
    const googleBtnText = document.querySelector('.google-btn-text');
    const toggleLink = document.getElementById('login-link')


    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const termsCheckbox = document.getElementById('terms');

    let isLoginMode = false;

    function toggleFormMode() {
        if (isLoginMode) {

            authTitle.textContent = 'Sign In';
            authSubtitle.textContent = 'Welcome back! Please sign in to continue.';
            submitButton.textContent = 'Sign In';
            googleBtnText.textContent = 'Sign in With Google';
            toggleLink.firstChild.textContent = "Don't have an account? ";
            toggleAuthMode.textContent = "Sign Up";


            nameGroup.style.display = 'none';
            confirmPasswordGroup.style.display = 'none';
            termsGroup.style.display = 'none';


            fullNameInput.required = false;
            confirmPasswordInput.required = false;
            termsCheckbox.required = false;

        } else {

            authTitle.textContent = 'Sign Up';
            authSubtitle.textContent = 'Sign up to unlock your personalized experience.';
            submitButton.textContent = 'Sign Up';
            googleBtnText.textContent = 'Sign up With Google';
            toggleAuthMode.textContent = 'Sign In';
            toggleLink.firstChild.textContent = "Already have an account? ";


            nameGroup.style.display = 'block';
            confirmPasswordGroup.style.display = 'block';
            termsGroup.style.display = 'flex';


            fullNameInput.required = true;
            confirmPasswordInput.required = true;
            termsCheckbox.required = true;
        }
    }

    toggleAuthMode.addEventListener('click', function (e) {
        e.preventDefault();
        isLoginMode = !isLoginMode;
        toggleFormMode();
    });

    authForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = emailInput.value;
        const password = passwordInput.value;

        if (isLoginMode) {

            const details = {
                email: email,
                password: password
            };
            console.log(details);
            alert('Login Successful');

            // Clear fields
            emailInput.value = '';
            passwordInput.value = '';

        } else {

            // Sign-up logic
            const fullName = fullNameInput.value;
            const confirmPassword = confirmPasswordInput.value;
            const termsAccepted = termsCheckbox.checked;


            const details = {
                fullName: fullName,
                email: email,
                password: password
            };

            // Validation
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }

            if (!termsAccepted) {
                alert('You must accept the terms and conditions to sign up.');
                return;
            }

            console.log(details);
            alert('Account Created Successfully!');

            // Clear all fields
            authForm.reset();
            termsCheckbox.checked = false;
        }
    });

    // Initialize form mode
    toggleFormMode();
});