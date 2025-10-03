// Enable smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    var navLinks = document.querySelectorAll('.navbar a[href^="#"]');
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            var targetId = this.getAttribute('href').slice(1);
            var target = document.getElementById(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
// Make book cards in the Popular Series section clickable and redirect to book.html
document.addEventListener('DOMContentLoaded', function() {
    var productsSection = document.querySelector('.products');
    if (productsSection) {
        var bookCards = productsSection.querySelectorAll('.book-card');
        bookCards.forEach(function(card) {
            card.style.cursor = 'pointer';
            card.addEventListener('click', function() {
                window.location.href = 'book.html';
            });
        });
    }
});
// Helper to generate a unique book ID from card content
function getBookIdFromCard(card) {
    // Use book title and author for uniqueness
    var title = card.querySelector('.book-title')?.textContent?.trim() || 'unknown';
    var author = card.querySelector('.book-author')?.textContent?.trim() || 'unknown';
    // Encode to make it URL safe
    return encodeURIComponent(title.replace(/\s+/g, '_') + '-' + author.replace(/\s+/g, '_'));
}

document.addEventListener('DOMContentLoaded', function() {
    // Category section
    var categorySection = document.querySelector('.category');
    if (categorySection) {
        var bookCards = categorySection.querySelectorAll('.book-card');
        bookCards.forEach(function(card) {
            card.style.cursor = 'pointer';
            card.addEventListener('click', function() {
                var bookId = getBookIdFromCard(card);
                window.location.href = 'book.html?book=' + bookId;
            });
        });
    }

    // Popular Series section
    var productsSection = document.querySelector('.products');
    if (productsSection) {
        var bookCards = productsSection.querySelectorAll('.book-card');
        bookCards.forEach(function(card) {
            card.style.cursor = 'pointer';
            card.addEventListener('click', function() {
                var bookId = getBookIdFromCard(card);
                window.location.href = 'book.html?book=' + bookId;
            });
        });
    }
});
const categoryButtons = document.querySelectorAll('.category-btn');
        const sliderWrapper = document.getElementById('sliderWrapper');

        categoryButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Remove active class from all buttons
                categoryButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                button.classList.add('active');
                
                // Get the category index
                const categoryIndex = parseInt(button.getAttribute('data-category'));
                
                // Calculate the transform value (each section is 25% wide)
                const translateX = categoryIndex * -25;
                
                // Apply the transform
                sliderWrapper.style.transform = `translateX(${translateX}%)`;
            });
        });

        // Optional: Add keyboard navigation
        document.addEventListener('keydown', (e) => {
            const activeButton = document.querySelector('.category-btn.active');
            const currentIndex = parseInt(activeButton.getAttribute('data-category'));
            let newIndex;

            if (e.key === 'ArrowLeft' && currentIndex > 0) {
                newIndex = currentIndex - 1;
            } else if (e.key === 'ArrowRight' && currentIndex < 3) {
                newIndex = currentIndex + 1;
            }

            if (newIndex !== undefined) {
                const targetButton = document.querySelector(`[data-category="${newIndex}"]`);
                targetButton.click();
            }
        });

        // Search functionality (basic implementation)
        const searchInput = document.getElementById('name-input');
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const bookCards = document.querySelectorAll('.book-card');
            
            bookCards.forEach(card => {
                const title = card.querySelector('.book-title').textContent.toLowerCase();
                const author = card.querySelector('.book-author').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || author.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = searchTerm === '' ? 'block' : 'none';
                }
            });
        });