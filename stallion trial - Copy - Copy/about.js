
        // why choose us


         document.addEventListener('DOMContentLoaded', function() {
            // Register GSAP plugins
            gsap.registerPlugin(ScrollTrigger);
            
            // Initialize animations
            initAnimations();
            
            function initAnimations() {
                // Title animations
                const titleTimeline = gsap.timeline({
                    scrollTrigger: {
                        trigger: ".section-title",
                        start: "top 80%",
                        toggleActions: "play none none none"
                    }
                });
                
                titleTimeline
                    .to(".split-title", {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        ease: "power3.out"
                    })
                    .to(".title-line", {
                        scaleX: 1,
                        duration: 1.2,
                        ease: "power3.inOut"
                    }, "-=0.5")
                    .to(".title-tagline", {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        ease: "power2.out"
                    }, "-=0.7");
                
                // Timeline animation
                gsap.to(".advantage-line", {
                    height: "100%",
                    duration: 2,
                    ease: "power2.inOut",
                    scrollTrigger: {
                        trigger: ".advantages-container",
                        start: "top 80%",
                        end: "bottom 20%",
                        scrub: 1
                    }
                });
                
                // Advantage items animations
                gsap.utils.toArray(".advantage-item").forEach((item, index) => {
                    // Dots animation
                    gsap.to(item.querySelector(".advantage-dot"), {
                        scale: 1,
                        duration: 0.5,
                        ease: "back.out(1.7)",
                        scrollTrigger: {
                            trigger: item,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    });
                    
                    // Content animation
                    gsap.to(item, {
                        opacity: 1,
                        duration: 0.8,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: item,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    });
                    
                    // Title line animation
                    gsap.to(item.querySelector(".advantage-content h3::before"), {
                        width: "15px",
                        duration: 0.6,
                        ease: "power1.inOut",
                        scrollTrigger: {
                            trigger: item,
                            start: "top 80%",
                            toggleActions: "play none none none"
                        }
                    });
                });
                
                // Add hover effect for advantage items
                const advantageItems = document.querySelectorAll('.advantage-item');
                advantageItems.forEach(item => {
                    const headingLine = item.querySelector('.advantage-content h3::before');
                    
                    item.addEventListener('mouseenter', () => {
                        gsap.to(headingLine, {
                            width: "15px",
                            duration: 0.3,
                            ease: "power1.out"
                        });
                    });
                    
                    item.addEventListener('mouseleave', () => {
                        gsap.to(headingLine, {
                            width: "0px",
                            duration: 0.3,
                            ease: "power1.in"
                        });
                    });
                });
            }
        });
