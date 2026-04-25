document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Vanilla Tilt 3D Effect Script
    const tiltElements = document.querySelectorAll('.vanilla-tilt');
    
    tiltElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            
            // Calculate mouse position relative to center of element
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Percentage of mouse offset from center (-1 to 1)
            const percentX = (x - centerX) / centerX;
            const percentY = (y - centerY) / centerY;
            
            // Max tilt angle
            const maxTilt = 15;
            
            // Calculate rotation
            const rotateX = maxTilt * -percentY; // negative because up is negative Y but positive pitch
            const rotateY = maxTilt * percentX;
            
            // Apply transform
            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        element.addEventListener('mouseleave', () => {
            // Reset to default smoothly
            element.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            element.style.transition = 'transform 0.5s ease-out';
        });
        
        element.addEventListener('mouseenter', () => {
            // Remove transition for immediate following
            element.style.transition = 'none';
        });
    });
});
