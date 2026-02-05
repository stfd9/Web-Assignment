document.addEventListener("DOMContentLoaded", function() {
    const searchButton = document.querySelector('.search button');
    const searchInput = document.querySelector('.search input');
    const faqItems = document.querySelectorAll('.faq-wrapper');
    const faqHeaders = document.querySelectorAll('.faq-contentbox h2');

    searchButton.addEventListener('click', searchFAQ);
    searchInput.addEventListener('input', function() {
        if (searchInput.value.trim() === '') {
            resetFAQ();
        }
    });

    function searchFAQ() {
        const searchTerm = searchInput.value.toLowerCase();

        if (searchTerm.trim() !== '') {
            let foundMatch = false;

            faqItems.forEach(item => {
                const question = item.querySelector('.faq-question').textContent.toLowerCase();
                const answer = item.querySelector('.faq-answer').textContent.toLowerCase();

                if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                    item.style.display = 'block';
                    foundMatch = true;
                } else {
                    item.style.display = 'none';
                }
            });

            faqHeaders.forEach(header => {
                let sectionHasMatch = false;
                const sectionItems = header.parentElement.querySelectorAll('.faq-wrapper');

                sectionItems.forEach(sectionItem => {
                    if (sectionItem.style.display !== 'none') {
                        sectionHasMatch = true;
                    }
                });

                if (sectionHasMatch) {
                    header.style.display = 'block';
                } else {
                    header.style.display = 'none';
                }
            });

            if (!foundMatch) {
                alert('No results found.');
            }
        } else {
            resetFAQ();
            alert('Please enter a search term.');
        }
    }

    function resetFAQ() {
        faqItems.forEach(item => {
            item.style.display = 'block';
        });

        faqHeaders.forEach(header => {
            header.style.display = 'block';
        });
    }
});
