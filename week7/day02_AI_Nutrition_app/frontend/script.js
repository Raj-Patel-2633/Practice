const API_BASE_URL = 'http://localhost:5000/api';

// DOM Elements
const form = document.getElementById('nutrition-form');
const registrationForm = document.getElementById('registration-form');
const userSetup = document.getElementById('user-setup');
const userProfile = document.getElementById('user-profile');
const healthProfileSection = document.getElementById('health-profile-section');
const generateBtn = document.getElementById('generate-btn');
const resultsSection = document.getElementById('results-section');
const changeUserBtn = document.getElementById('change-user-btn');

// State
let macroChart = null;
let currentUser = null;

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    checkLoggedInUser();
});

function checkLoggedInUser() {
    const savedUser = localStorage.getItem('nutrition_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showProfile(currentUser);
    } else {
        showRegistration();
    }
}

function showRegistration() {
    userSetup.classList.remove('hidden');
    userProfile.classList.add('hidden');
    healthProfileSection.classList.add('hidden');
    resultsSection.classList.add('hidden');
}

function showProfile(user) {
    currentUser = user;
    document.getElementById('display-name').textContent = user.name;
    document.getElementById('display-email').textContent = user.email;
    document.getElementById('display-id').textContent = user.id;
    document.getElementById('userId').value = user.id;

    userSetup.classList.add('hidden');
    userProfile.classList.remove('hidden');
    healthProfileSection.classList.remove('hidden');
}

// Event Handlers
registrationForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;

    try {
        const response = await fetch(`${API_BASE_URL}/users/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Registration failed');
        }

        const user = data.user;
        localStorage.setItem('nutrition_user', JSON.stringify(user));
        showProfile(user);
        alert('Registration successful!');

    } catch (error) {
        console.error('Error:', error);
        alert('Error: ' + error.message);
    }
});

changeUserBtn.addEventListener('click', () => {
    localStorage.removeItem('nutrition_user');
    currentUser = null;
    showRegistration();
});

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const loader = generateBtn.querySelector('.loader');
    const btnText = generateBtn.querySelector('.btn-text');

    // Show Loader
    loader.classList.remove('hidden');
    btnText.textContent = 'Generating...';
    generateBtn.disabled = true;

    // Get Form Data
    const formData = {
        userId: document.getElementById('userId').value,
        healthProfile: {
            age: parseInt(document.getElementById('age').value),
            gender: document.getElementById('gender').value,
            heightCm: parseInt(document.getElementById('height').value),
            weightKg: parseInt(document.getElementById('weight').value),
            activityLevel: document.getElementById('activity').value,
            dietaryGoal: document.getElementById('goal').value
        }
    };

    try {
        // First validate the ID on frontend too (just in case)
        if (!formData.userId) {
            throw new Error("No User ID found. Please set up your profile first.");
        }

        const response = await fetch(`${API_BASE_URL}/meal-plans/ai-generate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to generate meal plan');
        }

        const mealPlan = data.mealPlan;
        displayMealPlan(mealPlan);
        updateMacroChart(mealPlan);
        
        resultsSection.classList.remove('hidden');
        resultsSection.scrollIntoView({ behavior: 'smooth' });

    } catch (error) {
        console.error('Error:', error);
        alert(error.message);
    } finally {
        loader.classList.add('hidden');
        btnText.textContent = 'Generate AI Meal Plan';
        generateBtn.disabled = false;
    }
});

function displayMealPlan(plan) {
    document.getElementById('plan-title').textContent = plan.title;
    document.getElementById('daily-calories').textContent = plan.dailyCalorieTarget;

    const mealsList = document.getElementById('meals-list');
    mealsList.innerHTML = '';

    const categories = ['breakfast', 'lunch', 'dinner', 'snacks'];
    
    categories.forEach(cat => {
        if (plan.meals[cat] && plan.meals[cat].length > 0) {
            plan.meals[cat].forEach(meal => {
                const mealEl = createMealElement(cat, meal);
                mealsList.appendChild(mealEl);
            });
        }
    });
}

function createMealElement(category, meal) {
    const div = document.createElement('div');
    div.className = 'meal-item';
    const catTitle = category.charAt(0).toUpperCase() + category.slice(1);
    
    div.innerHTML = `
        <div class="meal-header">
            <span class="meal-name">${catTitle}: ${meal.name}</span>
            <span class="meal-calories">${meal.calories} kcal</span>
        </div>
        <div class="meal-macros">
            <span class="macro-tag macro-p">P: ${meal.protein}g</span>
            <span class="macro-tag macro-c">C: ${meal.carbs}g</span>
            <span class="macro-tag macro-f">F: ${meal.fat}g</span>
        </div>
        <div class="meal-ingredients">
            <strong>Ingredients:</strong> ${meal.ingredients.join(', ')}
        </div>
    `;
    return div;
}

function updateMacroChart(plan) {
    let totalP = 0, totalC = 0, totalF = 0;

    Object.keys(plan.meals).forEach(cat => {
        plan.meals[cat].forEach(meal => {
            totalP += meal.protein || 0;
            totalC += meal.carbs || 0;
            totalF += meal.fat || 0;
        });
    });

    const ctx = document.getElementById('macroChart').getContext('2d');
    if (macroChart) macroChart.destroy();

    macroChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Protein', 'Carbs', 'Fats'],
            datasets: [{
                data: [totalP, totalC, totalF],
                backgroundColor: ['#4CAF50', '#2196F3', '#FF9800'],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: { family: 'Outfit', size: 14 }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: (item) => {
                            const val = item.raw;
                            const total = totalP + totalC + totalF;
                            const percentage = ((val / (total || 1)) * 100).toFixed(1);
                            return `${item.label}: ${val}g (${percentage}%)`;
                        }
                    }
                }
            },
            cutout: '70%'
        }
    });
}
