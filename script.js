document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer for scroll animations (fade in elements)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Prepare elements for animation
    const animateElements = document.querySelectorAll('.feature-card, .lab-card, .prereq-card, .learning-list li');
    
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index % 3 * 0.1}s`;
        observer.observe(el);
    });

    // SVG Line drawing logic for hero visual
    const createLines = () => {
        const svg = document.querySelector('.connections');
        if (!svg) return;
        
        svg.innerHTML = ''; // Clear existing
        
        const nodes = [
            document.querySelector('.node-1'),
            document.querySelector('.node-2'),
            document.querySelector('.node-3')
        ];
        
        const centerNode = document.querySelector('.node-center');
        const container = document.querySelector('.visual-card');
        
        if (!nodes[0] || !centerNode || !container) return;
        
        const updateLines = () => {
            const containerRect = container.getBoundingClientRect();
            const centerRect = centerNode.getBoundingClientRect();
            
            const centerX = centerRect.left - containerRect.left + centerRect.width / 2;
            const centerY = centerRect.top - containerRect.top + centerRect.height / 2;
            
            let svgContent = '';
            
            nodes.forEach(node => {
                const rect = node.getBoundingClientRect();
                const x = rect.left - containerRect.left + rect.width / 2;
                const y = rect.top - containerRect.top + rect.height / 2;
                
                svgContent += `<line x1="${x}" y1="${y}" x2="${centerX}" y2="${centerY}" stroke="rgba(99, 102, 241, 0.3)" stroke-width="2" stroke-dasharray="5,5" />`;
            });
            
            svg.innerHTML = svgContent;
            requestAnimationFrame(updateLines);
        };
        
        updateLines();
    };
    
    // Start drawing lines after a short delay to ensure layout is complete
    setTimeout(createLines, 500);
});
