// ===== CONTACT FORM VALIDATION =====

document.addEventListener('DOMContentLoaded', function() {
    const submitBtn = document.getElementById('submitBtn');
    
    if (submitBtn) {
        submitBtn.addEventListener('click', handleFormSubmit);
    }

    // Clear error messages on input
    const inputs = ['nameInput', 'emailInput', 'messageInput'];
    inputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('input', function() {
                clearError(inputId);
            });
        }
    });
});

// ===== HANDLE FORM SUBMISSION =====
function handleFormSubmit(e) {
    e.preventDefault();

    // Clear previous errors
    clearAllErrors();

    // Get form values
    const name = document.getElementById('nameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const message = document.getElementById('messageInput').value.trim();

    // Validate form
    let isValid = true;

    if (!name) {
        showError('nameInput', 'Name is required');
        isValid = false;
    }

    if (!email) {
        showError('emailInput', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('emailInput', 'Email is invalid');
        isValid = false;
    }

    if (!message) {
        showError('messageInput', 'Message is required');
        isValid = false;
    } else if (message.length < 10) {
        showError('messageInput', 'Message must be at least 10 characters');
        isValid = false;
    }

    // If form is valid, show success message
    if (isValid) {
        showSuccessMessage();
        clearForm();
    }
}

// ===== VALIDATION FUNCTIONS =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showError(inputId, message) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(inputId.replace('Input', 'Error'));
    
    if (input) {
        input.classList.add('error');
    }
    
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearError(inputId) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(inputId.replace('Input', 'Error'));
    
    if (input) {
        input.classList.remove('error');
    }
    
    if (errorElement) {
        errorElement.textContent = '';
    }
}

function clearAllErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
    });

    const inputs = document.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.classList.remove('error');
    });
}

// ===== SUCCESS MESSAGE =====
function showSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    
    if (successMessage) {
        successMessage.style.display = 'block';
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Hide success message after 3 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 3000);
    }
}

// ===== CLEAR FORM =====
function clearForm() {
    document.getElementById('nameInput').value = '';
    document.getElementById('emailInput').value = '';
    document.getElementById('messageInput').value = '';
}

