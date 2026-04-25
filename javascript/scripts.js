document.addEventListener('DOMContentLoaded', function() {
    // Function to randomly select a color from a custom set
    function getRandomCustomColor() {
        const customColors = ['#FF5733', '#33FF57', '#3357FF', '#F39C12', '#8E44AD', '#1ABC9C'];
        const randomIndex = Math.floor(Math.random() * customColors.length);
        return customColors[randomIndex];
    }

    // Add event listeners for hover color change on nav links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('mouseover', function() {
            this.style.color = getRandomCustomColor();
        });
        link.addEventListener('mouseout', function() {
            this.style.color = '';
        });
    });

    // Initialize Masonry on page load
    initMasonry();

    // Handle video thumbnail click for autoplay
    const videoId = 'ZgBMrGfVxbg';
    const videoThumbnail = document.getElementById('video-thumbnail');

    // Ensure the video-thumbnail exists
    if (videoThumbnail) {
        videoThumbnail.addEventListener('click', function() {
            this.innerHTML = `<iframe width="560" height="315" src="https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1&rel=0&showinfo=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
            
            // Reinitialize Masonry after the video is loaded
            setTimeout(initMasonry, 500);
        });
    } else {
        console.error('Element with ID "video-thumbnail" not found.');
    }
});
