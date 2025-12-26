// Get form and form elements
const form = document.getElementById('registrationForm');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const dateOfBirth = document.getElementById('dateOfBirth');
const country = document.getElementById('country');
const terms = document.getElementById('terms');
const successMessage = document.getElementById('successMessage');

// Validation functions
function validateName(name) {
    const namePattern = /^[a-zA-Z\s]{3,}$/;
    return namePattern.test(name);
}

function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

function validatePhone(phone) {
    // Remove all non-digit characters
    const cleanPhone = phone.replace(/\D/g, '');
    return cleanPhone.length === 10;
}

function validatePassword(password) {
    // At least 8 characters, one uppercase, one lowercase, one number
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return passwordPattern.test(password);
}

function validateAge(dateString) {
    const today = new Date();
    const birthDate = new Date(dateString);
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        return age - 1 >= 18;
    }
    return age >= 18;
}

function validateGender() {
    const genderInputs = document.querySelectorAll('input[name="gender"]');
    return Array.from(genderInputs).some(input => input.checked);
}

// Display error message
function showError(input, message) {
    const errorElement = document.getElementById(input.id + 'Error');
    errorElement.textContent = message;
    input.classList.add('error');
    input.classList.remove('success');
}

// Display success state
function showSuccess(input) {
    const errorElement = document.getElementById(input.id + 'Error');
    errorElement.textContent = '';
    input.classList.remove('error');
    input.classList.add('success');
}

// Clear validation state
function clearValidation(input) {
    const errorElement = document.getElementById(input.id + 'Error');
    errorElement.textContent = '';
    input.classList.remove('error');
    input.classList.remove('success');
}

// Real-time validation for name
fullName.addEventListener('blur', function() {
    if (this.value.trim() === '') {
        showError(this, 'Name is required');
    } else if (!validateName(this.value)) {
        showError(this, 'Name must be at least 3 characters and contain only letters');
    } else {
        showSuccess(this);
    }
});

fullName.addEventListener('input', function() {
    if (this.value.trim() !== '' && this.classList.contains('error')) {
        if (validateName(this.value)) {
            showSuccess(this);
        }
    }
});

// Real-time validation for email
email.addEventListener('blur', function() {
    if (this.value.trim() === '') {
        showError(this, 'Email is required');
    } else if (!validateEmail(this.value)) {
        showError(this, 'Please enter a valid email address');
    } else {
        showSuccess(this);
    }
});

email.addEventListener('input', function() {
    if (this.value.trim() !== '' && this.classList.contains('error')) {
        if (validateEmail(this.value)) {
            showSuccess(this);
        }
    }
});

// Real-time validation for phone
phone.addEventListener('blur', function() {
    if (this.value.trim() === '') {
        showError(this, 'Phone number is required');
    } else if (!validatePhone(this.value)) {
        showError(this, 'Please enter a valid 10-digit phone number');
    } else {
        showSuccess(this);
    }
});

phone.addEventListener('input', function() {
    if (this.value.trim() !== '' && this.classList.contains('error')) {
        if (validatePhone(this.value)) {
            showSuccess(this);
        }
    }
});

// Real-time validation for password
password.addEventListener('blur', function() {
    if (this.value === '') {
        showError(this, 'Password is required');
    } else if (!validatePassword(this.value)) {
        showError(this, 'Password must be at least 8 characters with uppercase, lowercase, and number');
    } else {
        showSuccess(this);
    }
});

password.addEventListener('input', function() {
    if (this.value !== '' && this.classList.contains('error')) {
        if (validatePassword(this.value)) {
            showSuccess(this);
        }
    }
    
    // Also validate confirm password if it has a value
    if (confirmPassword.value !== '') {
        if (this.value === confirmPassword.value) {
            showSuccess(confirmPassword);
        } else {
            showError(confirmPassword, 'Passwords do not match');
        }
    }
});

// Real-time validation for confirm password
confirmPassword.addEventListener('blur', function() {
    if (this.value === '') {
        showError(this, 'Please confirm your password');
    } else if (this.value !== password.value) {
        showError(this, 'Passwords do not match');
    } else {
        showSuccess(this);
    }
});

confirmPassword.addEventListener('input', function() {
    if (this.value !== '') {
        if (this.value === password.value) {
            showSuccess(this);
        } else if (this.classList.contains('error')) {
            showError(this, 'Passwords do not match');
        }
    }
});

// Real-time validation for date of birth
dateOfBirth.addEventListener('blur', function() {
    if (this.value === '') {
        showError(this, 'Date of birth is required');
    } else if (!validateAge(this.value)) {
        showError(this, 'You must be at least 18 years old');
    } else {
        showSuccess(this);
    }
});

dateOfBirth.addEventListener('change', function() {
    if (this.value !== '') {
        if (validateAge(this.value)) {
            showSuccess(this);
        } else {
            showError(this, 'You must be at least 18 years old');
        }
    }
});

// Validation for gender radio buttons
const genderInputs = document.querySelectorAll('input[name="gender"]');
genderInputs.forEach(input => {
    input.addEventListener('change', function() {
        const genderError = document.getElementById('genderError');
        genderError.textContent = '';
    });
});

// Real-time validation for country
country.addEventListener('blur', function() {
    if (this.value === '') {
        showError(this, 'Please select your country');
    } else {
        showSuccess(this);
    }
});

country.addEventListener('change', function() {
    if (this.value !== '') {
        showSuccess(this);
    }
});

// Real-time validation for terms checkbox
terms.addEventListener('change', function() {
    const termsError = document.getElementById('termsError');
    if (this.checked) {
        termsError.textContent = '';
    } else {
        termsError.textContent = 'You must agree to the terms and conditions';
    }
});

// Form submission handler
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    let isValid = true;
    
    // Validate name
    if (fullName.value.trim() === '') {
        showError(fullName, 'Name is required');
        isValid = false;
    } else if (!validateName(fullName.value)) {
        showError(fullName, 'Name must be at least 3 characters and contain only letters');
        isValid = false;
    } else {
        showSuccess(fullName);
    }
    
    // Validate email
    if (email.value.trim() === '') {
        showError(email, 'Email is required');
        isValid = false;
    } else if (!validateEmail(email.value)) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
    } else {
        showSuccess(email);
    }
    
    // Validate phone
    if (phone.value.trim() === '') {
        showError(phone, 'Phone number is required');
        isValid = false;
    } else if (!validatePhone(phone.value)) {
        showError(phone, 'Please enter a valid 10-digit phone number');
        isValid = false;
    } else {
        showSuccess(phone);
    }
    
    // Validate password
    if (password.value === '') {
        showError(password, 'Password is required');
        isValid = false;
    } else if (!validatePassword(password.value)) {
        showError(password, 'Password must be at least 8 characters with uppercase, lowercase, and number');
        isValid = false;
    } else {
        showSuccess(password);
    }
    
    // Validate confirm password
    if (confirmPassword.value === '') {
        showError(confirmPassword, 'Please confirm your password');
        isValid = false;
    } else if (confirmPassword.value !== password.value) {
        showError(confirmPassword, 'Passwords do not match');
        isValid = false;
    } else {
        showSuccess(confirmPassword);
    }
    
    // Validate date of birth
    if (dateOfBirth.value === '') {
        showError(dateOfBirth, 'Date of birth is required');
        isValid = false;
    } else if (!validateAge(dateOfBirth.value)) {
        showError(dateOfBirth, 'You must be at least 18 years old');
        isValid = false;
    } else {
        showSuccess(dateOfBirth);
    }
    
    // Validate gender
    if (!validateGender()) {
        document.getElementById('genderError').textContent = 'Please select your gender';
        isValid = false;
    }
    
    // Validate country
    if (country.value === '') {
        showError(country, 'Please select your country');
        isValid = false;
    } else {
        showSuccess(country);
    }
    
    // Validate terms
    if (!terms.checked) {
        document.getElementById('termsError').textContent = 'You must agree to the terms and conditions';
        isValid = false;
    }
    
    // If all validations pass
    if (isValid) {
        // Hide form and show success message
        form.style.display = 'none';
        successMessage.style.display = 'block';
        
        // Log form data to console
        console.log('Form submitted successfully!');
        console.log({
            fullName: fullName.value,
            email: email.value,
            phone: phone.value,
            dateOfBirth: dateOfBirth.value,
            gender: document.querySelector('input[name="gender"]:checked').value,
            country: country.value
        });
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth' });
    } else {
        // Scroll to first error
        const firstError = form.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
});

// Reset form handler
form.addEventListener('reset', function() {
    // Clear all validation states
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        clearValidation(input);
    });
    
    // Clear error messages
    document.querySelectorAll('.error-message').forEach(error => {
        error.textContent = '';
    });
    
    // Hide success message and show form
    successMessage.style.display = 'none';
    form.style.display = 'block';
});

// Log initialization
console.log('Form validation script loaded successfully!');
