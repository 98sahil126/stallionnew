 function handleSubmit(event) {
            event.preventDefault();
            
            const formData = {
                companyName: document.getElementById('companyName').value,
                contactName: document.getElementById('contactName').value,
                role: document.getElementById('role').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                formatOfInterest: document.getElementById('formatOfInterest').value,
                message: document.getElementById('message').value
            };

            console.log('Form submitted:', formData);
            alert('Thank you for your submission! We will get back to you soon.');
            
            // Reset form
            event.target.reset();
        }