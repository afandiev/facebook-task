
    window.onload = function() 
    {
        const loginForm = document.getElementById('loginForm')  
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault()
            console.log('Login button clicked!')    
            const email = document.getElementById('email').value
            const password = document.getElementById('password').value
            console.log('Email/phone:', email)
            console.log('Password:', password)
        })
    }