const generateBtn = document.getElementById('generate');
const numbersContainer = document.getElementById('numbers');
const themeToggleBtn = document.getElementById('theme-toggle');

const savedTheme = localStorage.getItem('theme') || 'light';

const applyTheme = theme => {
    document.body.classList.toggle('dark-mode', theme === 'dark');
    themeToggleBtn.textContent = theme === 'dark' ? 'White Mode' : 'Dark Mode';
    themeToggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to white mode' : 'Switch to dark mode'
    );
};

applyTheme(savedTheme);

themeToggleBtn.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
    localStorage.setItem('theme', nextTheme);
    applyTheme(nextTheme);
});

const getBallClass = number => {
    if (number <= 10) {
        return 'ball-yellow';
    }
    if (number <= 20) {
        return 'ball-blue';
    }
    if (number <= 30) {
        return 'ball-red';
    }
    if (number <= 40) {
        return 'ball-gray';
    }
    return 'ball-green';
};

generateBtn.addEventListener('click', () => {
    numbersContainer.innerHTML = '';
    const lottoNumbers = [];
    while (lottoNumbers.length < 6) {
        const randomNumber = Math.floor(Math.random() * 45) + 1;
        if (!lottoNumbers.includes(randomNumber)) {
            lottoNumbers.push(randomNumber);
        }
    }
    lottoNumbers.sort((a, b) => a - b);
    lottoNumbers.forEach(number => {
        const numberDiv = document.createElement('div');
        numberDiv.classList.add('number', getBallClass(number));
        numberDiv.textContent = number;
        numbersContainer.appendChild(numberDiv);
    });
});
