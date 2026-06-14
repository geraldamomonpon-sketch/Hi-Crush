let selectedFoods = ['Pasta']; // Default selected value matches UI
let chosenDate = "2026-06-25";
let chosenTime = "9:00 PM 🌙 — late night menace mode";

// Kunin ang container at button elements para sa runaway logic
const noBtn = document.getElementById("runaway-no");
// Siguraduhing may id="card-container" (o kung ano man ang tawag mo) ang parent element sa HTML
const container = document.getElementById("card-container") || noBtn.parentElement; 

// Simple navigation coordinator between UI screens
function nextStep(stepNumber) {
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
    });
    document.getElementById(`step-${stepNumber}`).classList.add('active');
}

// 1. Runaway No Button Code Logic
function moveNoButton() {
    // Determine bounds within the card container
    const padding = 20;

    const maxX = container.clientWidth - noBtn.offsetWidth - padding;
    const maxY = container.clientHeight - noBtn.offsetHeight - padding;

    // Generate random coordinates inside the safe bounds
    const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
    const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

    // Siguraduhing naka-absolute o fixed position ang button sa CSS para gumana ito
    noBtn.style.position = "absolute"; 
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
}

// PARA SA PC/LAPTOP: Umiiwas kapag itinapat o idinaan ang mouse cursor
noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('mouseover', moveNoButton);

// PARA SA PHONE: Umiiwas agad sa unang dampi pa lang ng daliri nang hindi naki-click
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Hinaharang ang click event ng phone para mapilitang umiwas lang ang button
    moveNoButton();
});
// If they managed to actually bypass the evasion parameters and select it
noBtn.addEventListener('click', () => {
    nextStep(2);
});

// 2. Data State Pickers
function saveDateTime() {
    const dateValue = document.getElementById('date-input').value;
    const timeValue = document.getElementById('time-input').value;

    if (dateValue) chosenDate = dateValue;
    if (timeValue) chosenTime = timeValue;

    nextStep(4);
}

function toggleFood(element, foodName) {
    element.classList.toggle('selected');

    if (selectedFoods.includes(foodName)) {
        selectedFoods = selectedFoods.filter(item => item !== foodName);
    } else {
        selectedFoods.push(foodName);
    }
}

// 3. Compile dynamically written summaries
function generateSummary() {
    // Turn dates (YYYY-MM-DD) into readable formats like "Thursday, June 25th"
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    const dateObj = new Date(chosenDate);
    let formattedDate = dateObj.toLocaleDateString('en-US', options);

    // Extract short-hand time strings
    const cleanTime = chosenTime.split('—')[0].trim();

    document.getElementById('final-date').innerText = `${formattedDate} at ${cleanTime}`;

    // Gather string choices dynamically
    if (selectedFoods.length > 0) {
        document.getElementById('final-food').innerText = selectedFoods.join(', ');
    } else {
        document.getElementById('final-food').innerText = "Anything works! 🙌";
    }

    nextStep(5);
}

// 4. Utility Copy To Clipboard Actions
function copyDetails() {
    const finalDateStr = document.getElementById('final-date').innerText;
    const finalFoodStr = document.getElementById('final-food').innerText;

    const textToCopy = `It's a date! ❤️\n🗓️ When: ${finalDateStr}\n🍕 Food Prefs: ${finalFoodStr}\n\nLock it in! 🔥`;

    navigator.clipboard.writeText(textToCopy).then(() => {
        alert('Plan details copied directly to clipboard! Go ahead and paste it to them.');
    }).catch(err => {
        console.error('Could not copy string text components: ', err);
    });
}

function downloadPlan() {
    const finalDateStr = document.getElementById("final-date").innerText;
    const finalFoodStr = document.getElementById("final-food").innerText;

    const text = `❤️ It's a Date!\n\n🗓️ ${finalDateStr}\n\n🍕 Food:\n${finalFoodStr}\n\nCan't wait to see you! ❤️`;

    const blob = new Blob([text], { type: "text/plain" });
    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "Our-Date-Plan.txt";
    link.click();

    URL.revokeObjectURL(link.href);
}

function savePlan() {
    localStorage.setItem(
        "datePlan",
        JSON.stringify({
            date: document.getElementById("final-date").innerText,
            food: document.getElementById("final-food").innerText
        })
    );

    alert("❤️ Plan saved on this device!");
}
function savePlan() {
    // 1. I-SAVE SA LOCAL STORAGE
    localStorage.setItem(
        "datePlan",
        JSON.stringify({
            date: document.getElementById("final-date").innerText,
            food: document.getElementById("final-food").innerText
        })
    );

    const finalDateStr = document.getElementById("final-date").innerText;
    const finalFoodStr = document.getElementById("final-food").innerText;

    // 2. LOGIC PARA AUTOMATIC MAG-DOWNLOAD ANG TEXT FILE
    const text = `❤️ It's a Date!\n\n🗓️ ${finalDateStr}\n\n🍕 Food:\n${finalFoodStr}\n\nCan't wait to see you! ❤️`;
    const blob = new Blob([text], { type: "text/plain" });
    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "Our-Date-Plan.txt";
    link.click();
    URL.revokeObjectURL(link.href);

    // 3. --- FIREWORKS OF HEARTS LOGIC ---
    const container = document.getElementById("hearts-container");
    const saveBtn = document.querySelector("button[onclick='savePlan()']") || document.activeElement;
    
    // Kunin ang eksaktong posisyon ng "Save Plan" button para doon magsimula ang sabog
    const btnRect = saveBtn.getBoundingClientRect();
    const startX = btnRect.left + btnRect.width / 2;
    const startY = btnRect.top + btnRect.height / 2;

    const heartEmojis = ['❤️', '💖', '💝', '💕', '💗', '💓'];
    const particleCount = 40; // Dami ng puso na sasabog

    for (let i = 0; i < particleCount; i++) {
        const heart = document.createElement("span");
        heart.className = "heart-particle";
        
        // Pumili ng random na hugis ng puso
        heart.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        
        // Simulang posisyon (sentro ng button)
        heart.style.left = `${startX}px`;
        heart.style.top = `${startY}px`;

        // Kalkulahin ang random na direksyon ng sabog (Angle at Distansya)
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 200 + 100;
        
        // I-set bilang CSS variables para sa keyframe animation
        const targetX = Math.cos(angle) * velocity;
        const targetY = Math.sin(angle) * velocity - 50;
        const randomScale = Math.random() * 0.8 + 0.6;
        const randomRotate = Math.random() * 360;

        heart.style.setProperty('--tx', `${targetX}px`);
        heart.style.setProperty('--ty', `${targetY}px`);
        heart.style.setProperty('--scale', randomScale);
        heart.style.setProperty('--rot', `${randomRotate}deg`);

        // Ipasok sa container ang puso
        container.appendChild(heart);

        // Alisin sa DOM ang puso pagkatapos ng animation
        heart.addEventListener("animationend", () => {
            heart.remove();
        });
    }

    // 4. ALERT MESSAGE (May kaunting delay para makita muna ang fireworks at download prompt)
    setTimeout(() => {
        alert("❤️ Plan saved and downloaded on your device!");
    }, 600);
}