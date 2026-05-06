// Check for saved dark mode preference on load
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    document.getElementById('theme-toggle').textContent = "Switch to Light Mode";
}

const themeToggle = document.getElementById('theme-toggle');

themeToggle.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.classList.toggle('dark-mode');
    
    // SAVE the preference
    if(document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = "Switch to Light Mode";
    } else {
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = "Switch to Dark Mode";
    }
});