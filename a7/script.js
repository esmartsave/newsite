const storageKey = 's10-and-a7';
const form = document.querySelector('#entry-form');
const tableRows = document.querySelector('#table-rows');

function loadSubmissions() {
    return JSON.parse(localStorage.getItem(storageKey) ?? '[]');
}

if (form) {
    const formStatus = document.querySelector('#form-status');

    form.addEventListener('input', () => {
        formStatus.textContent = '';
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const submission = Object.fromEntries(new FormData(form));
        submission.submittedAt = new Date().toISOString();

        try {
            const submissions = loadSubmissions();
            submissions.push(submission);
            localStorage.setItem(storageKey, JSON.stringify(submissions));
        } catch {
            formStatus.textContent = '';
            const strong = document.createElement('strong');
            strong.textContent = 'Your message could not be saved in this browser!';
            formStatus.appendChild(strong);
            return;
        }

        form.reset();
        formStatus.textContent = '';
        const strong = document.createElement('strong');
        strong.textContent = 'Thank you for your message!';
        formStatus.appendChild(strong);
    });
}

if (tableRows) {
    const columns = tableRows.closest('table').querySelectorAll('thead th[data-field]');
    const clearButton = document.querySelector('#clear-table');
    const tableStatus = document.querySelector('#table-status');

    try {
        const submissions = loadSubmissions();

   