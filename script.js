// Global Session State Variable
let currentAuthMode = 'login'; 

// ====== CUSTOM IN-SCREEN ALERT FUNCTION ======
function showCustomAlert(title, message, iconClass = 'fa-circle-check') {
    document.getElementById('alertTitle').innerText = title;
    document.getElementById('alertMessage').innerText = message;
    document.getElementById('alertIcon').className = `fa-solid ${iconClass}`;
    document.getElementById('customAlert').style.display = 'flex';
}

function closeCustomAlert() {
    document.getElementById('customAlert').style.display = 'none';
}


// ====== MODAL HANDLING FUNCTIONS ======

function openAuthModal() {
    document.getElementById('authModal').style.display = 'flex';
}

function closeAuthModal() {
    document.getElementById('authModal').style.display = 'none';
}

// Switch Login / Sign Up Forms
function switchAuth(type) {
    currentAuthMode = type;
    const loginTab = document.getElementById('loginTab');
    const signupTab = document.getElementById('signupTab');
    const nameField = document.getElementById('authNameField');
    const nameInput = document.getElementById('authName');
    const submitBtn = document.getElementById('authSubmitBtn');

    if (type === 'login') {
        loginTab.classList.add('active');
        signupTab.classList.remove('active');
        nameField.style.display = 'none';
        nameInput.removeAttribute('required');
        submitBtn.innerText = 'Login';
    } else {
        signupTab.classList.add('active');
        loginTab.classList.remove('active');
        nameField.style.display = 'block';
        nameInput.setAttribute('required', 'required');
        submitBtn.innerText = 'Sign Up';
    }
}

// Payment Checkout Modals
function openPaymentModal(planName) {
    document.getElementById('selectedPlanName').innerText = planName;
    document.getElementById('paymentModal').style.display = 'flex';
}

function closePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
    document.getElementById('paymentForm').reset();
    document.getElementById('cardField').style.display = 'none';
}

function toggleCardField() {
    const payMethod = document.getElementById('payMethod').value;
    const cardField = document.getElementById('cardField');
    const cardInput = document.getElementById('payCard');

    if (payMethod === 'Credit/Debit Card') {
        cardField.style.display = 'block';
        cardInput.setAttribute('required', 'required');
    } else {
        cardField.style.display = 'none';
        cardInput.removeAttribute('required');
    }
}

// Global click closer
window.onclick = function(event) {
    if (event.target == document.getElementById('authModal')) closeAuthModal();
    if (event.target == document.getElementById('paymentModal')) closePaymentModal();
    if (event.target == document.getElementById('customAlert')) closeCustomAlert();
}


// ====== CORE FORM SUBMISSIONS WITH IN-SCREEN ALERTS & ACTIONS ======

// 1. Auth Submission (Handles Dashboard Activation)
function handleAuthSubmit(event) {
    event.preventDefault();
    
    let userName = document.getElementById('authName').value.trim();
    const userEmail = document.getElementById('authEmail').value.trim();
    
    // Default name fallback standard if user performs 'Login' action directly
    if (currentAuthMode === 'login' || !userName) {
        userName = userEmail.split('@')[0]; // Extract starting email string as username
    }

    // Modal close & reset
    document.getElementById('authForm').reset();
    closeAuthModal();

    // STEP A: Modify Navbar to display Profile Badge
    const navAuthActions = document.getElementById('navAuthActions');
    navAuthActions.innerHTML = `
        <div class="profile-badge" title="User Profile">
            <i class="fa-solid fa-user-gear text-neon"></i>
            <span>${userName}</span>
        </div>
    `;

    // STEP B: Populate and Expose the User Dashboard section panel
    document.getElementById('dashWelcomeName').innerText = userName;
    document.getElementById('dashboard').style.display = 'block';

    // Show custom high-end graphical popup
    showCustomAlert(
        currentAuthMode === 'login' ? 'Welcome Back!' : 'Account Created!', 
        `Hey ${userName}, your entry is authenticated. Custom Dashboard is now active.`, 
        'fa-user-shield'
    );

    // Auto-scroll screen directly into dashboard views smoothly
    setTimeout(() => {
        document.getElementById('dashboard').scrollIntoView({ behavior: 'smooth' });
    }, 600);
}

// 2. Checkout Payment Submissions
function handlePaymentSubmit(event) {
    event.preventDefault();
    
    const clientName = document.getElementById('payName').value;
    const targetPlan = document.getElementById('selectedPlanName').innerText;
    
    document.getElementById('paymentForm').reset();
    closePaymentModal();

    // Dynamically update dashboard plan display tracking if logged in
    const planStatusLabel = document.getElementById('dashPlanStatus');
    if (planStatusLabel) {
        planStatusLabel.innerText = targetPlan;
    }

    // Trigger Screen UI alert box
    showCustomAlert(
        'Payment Verified!', 
        `Congratulations ${clientName}! Your slot for "${targetPlan}" has been unlocked successfully. Get ready to sweat!`,
        'fa-file-invoice-dollar'
    );
}

// 3. Contact Form Submissions
function handleContactSubmit(event) {
    event.preventDefault();
    const senderName = document.getElementById('contactName').value;
    
    document.getElementById('contactForm').reset();

    // Trigger Screen UI alert box
    showCustomAlert(
        'Message Dispatched!', 
        `Thank you ${senderName}! Your message was successfully routed to our desk. Expect a response within 24 hours.`,
        'fa-paper-plane'
    );
}