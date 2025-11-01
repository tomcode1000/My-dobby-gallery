// script.js

// Current image index for modal navigation
let currentImageIndex = 0;
const totalImages = 50;

// Function to generate gallery items
function generateGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    
    // We have 50 images named 01.jpg to 50.jpeg
    for (let i = 1; i <= totalImages; i++) {
        // Determine file extension (first 37 are .jpg, rest are .jpeg)
        const extension = i <= 37 ? '.jpg' : '.jpeg';
        
        // Create gallery item container
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.dataset.index = i; // Store index for navigation
        
        // Create image element
        const img = document.createElement('img');
        img.src = `Dobby gallery/${i.toString().padStart(2, '0')}${extension}`;
        img.alt = `Dobby Artwork #${i}`;
        img.loading = 'lazy'; // For better performance
        
        // Create number label
        const numberLabel = document.createElement('div');
        numberLabel.className = 'image-number';
        numberLabel.textContent = `#${i}`;
        
        // Create download button
        const downloadBtn = document.createElement('button');
        downloadBtn.className = 'download-btn';
        downloadBtn.innerHTML = '<i class="fas fa-download"></i> Download';
        downloadBtn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent opening modal
            downloadImage(i);
        });
        
        // Add click event to open modal (only on image)
        img.addEventListener('click', function() {
            openModal(i);
        });
        
        // Append image, number, and download button to gallery item
        galleryItem.appendChild(img);
        galleryItem.appendChild(numberLabel);
        galleryItem.appendChild(downloadBtn);
        
        // Append gallery item to grid
        galleryGrid.appendChild(galleryItem);
    }
    
    // Add hover effects to gallery items
    addHoverEffects();
}

// Add hover effects to gallery items
function addHoverEffects() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            // Add floating effect to other items
            galleryItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.style.animation = 'float 3s ease-in-out infinite';
                }
            });
        });
        
        item.addEventListener('mouseleave', function() {
            // Reset animations
            galleryItems.forEach(otherItem => {
                otherItem.style.animation = 'float 6s ease-in-out infinite';
            });
        });
    });
}

// Function to open modal with clicked image
function openModal(imageIndex) {
    const modal = document.getElementById('modal');
    const modalImage = document.getElementById('modalImage');
    const caption = document.getElementById('caption');
    
    currentImageIndex = imageIndex;
    
    // Determine file extension
    const extension = imageIndex <= 37 ? '.jpg' : '.jpeg';
    
    modal.style.display = 'block';
    modalImage.src = `Dobby gallery/${imageIndex.toString().padStart(2, '0')}${extension}`;
    caption.innerHTML = `Dobby Artwork #${imageIndex}`;
    
    // Update share buttons with current image
    updateShareButtons(imageIndex);
}

// Function to close modal
function closeModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
}

// Function to navigate to next image
function nextImage() {
    currentImageIndex = currentImageIndex >= totalImages ? 1 : currentImageIndex + 1;
    openModal(currentImageIndex);
}

// Function to navigate to previous image
function prevImage() {
    currentImageIndex = currentImageIndex <= 1 ? totalImages : currentImageIndex - 1;
    openModal(currentImageIndex);
}

// Update share buttons with current image
function updateShareButtons(imageIndex) {
    const imageUrl = `${window.location.origin}/Dobby%20gallery/${imageIndex.toString().padStart(2, '0')}${imageIndex <= 37 ? '.jpg' : '.jpeg'}`;
    const text = `Check out this amazing Dobby artwork #${imageIndex} from Tolu Dobby Gallery!`;
    
    // Update modal share buttons
    document.getElementById('modalShareFacebook').onclick = () => shareOnFacebook(imageUrl, text);
    document.getElementById('modalShareTwitter').onclick = () => shareOnTwitter(imageUrl, text);
    document.getElementById('modalSharePinterest').onclick = () => shareOnPinterest(imageUrl, text);
    
    // Update header share buttons
    document.getElementById('shareFacebook').onclick = () => shareOnFacebook(window.location.href, 'Check out this amazing Tolu Dobby Gallery!');
    document.getElementById('shareTwitter').onclick = () => shareOnTwitter(window.location.href, 'Check out this amazing Tolu Dobby Gallery!');
    document.getElementById('sharePinterest').onclick = () => shareOnPinterest(window.location.href, 'Check out this amazing Tolu Dobby Gallery!');
}

// Social sharing functions
function shareOnFacebook(url, text) {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`, '_blank');
}

function shareOnTwitter(url, text) {
    // Fixed Twitter sharing URL
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank');
}

function shareOnPinterest(url, text) {
    // Fixed Pinterest sharing URL
    window.open(`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${encodeURIComponent(text)}`, '_blank');
}

// Download function
function downloadImage(imageIndex) {
    // Determine file extension
    const extension = imageIndex <= 37 ? '.jpg' : '.jpeg';
    const imageUrl = `Dobby gallery/${imageIndex.toString().padStart(2, '0')}${extension}`;
    
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `dobby-artwork-${imageIndex.toString().padStart(2, '0')}${extension}`; // Set the filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Filter functionality
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // In a real implementation, you would filter the gallery items here
            // For now, we'll just show a message
            const filterType = this.dataset.filter;
            console.log(`Filtering by: ${filterType}`);
        });
    });
}

// Keyboard navigation
function setupKeyboardNavigation() {
    document.addEventListener('keydown', function(event) {
        const modal = document.getElementById('modal');
        if (modal.style.display === 'block') {
            if (event.key === 'ArrowRight') {
                nextImage();
            } else if (event.key === 'ArrowLeft') {
                prevImage();
            } else if (event.key === 'Escape') {
                closeModal();
            }
        }
    });
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    generateGallery();
    setupFilters();
    setupKeyboardNavigation();
    
    // Set up modal controls
    document.querySelector('.close').addEventListener('click', closeModal);
    document.getElementById('prevBtn').addEventListener('click', prevImage);
    document.getElementById('nextBtn').addEventListener('click', nextImage);
    
    // Set up header social sharing buttons
    document.getElementById('shareFacebook').addEventListener('click', function() {
        shareOnFacebook(window.location.href, 'Check out this amazing Tolu Dobby Gallery!');
    });
    
    document.getElementById('shareTwitter').addEventListener('click', function() {
        shareOnTwitter(window.location.href, 'Check out this amazing Tolu Dobby Gallery!');
    });
    
    document.getElementById('sharePinterest').addEventListener('click', function() {
        shareOnPinterest(window.location.href, 'Check out this amazing Tolu Dobby Gallery!');
    });
    
    // Close modal when clicking outside the image
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('modal');
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // Add a subtle heartbeat effect to the header periodically
    setInterval(() => {
        const header = document.querySelector('header h1');
        header.style.animation = 'none';
        setTimeout(() => {
            header.style.animation = 'beat 2s infinite';
        }, 10);
    }, 10000);
});