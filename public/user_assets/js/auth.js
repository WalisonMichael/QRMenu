

$('#password').on('input', function () {

    let password = $(this).val();

    let strengthBar = $('#strengthBar');
    let strengthText = $('#strengthText');

    strengthBar.removeClass('weak strong');
    strengthText.removeClass('weak-text strong-text');

    if (password.length === 0) {
        strengthBar.css('width', '0%');
        strengthText.text('');
        return;
    }

    if (password.length < 6) {

        strengthBar.addClass('weak').css('width', '30%');
        strengthText
            .addClass('weak-text')
            .text('Too short - minimum 6 characters');

    } else {

        // Check password strength
        let score = 0;

        if (password.length >= 6) score++;
        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        if (score <= 3) {

            strengthBar.addClass('weak').css('width', '50%');

            strengthText
                .addClass('weak-text')
                .text('Weak password');

        } else {

            strengthBar.addClass('strong').css('width', '100%');

            strengthText
                .addClass('strong-text')
                .text('Strong password');
        }
    }
});

$('#UserRegistration').on('submit', function (e) {
    e.preventDefault();
    let fullname = $('#fullname').val();
    let email = $('#email').val();
    let contact = $('#contact').val();
    let password = $('#password').val();
    let con_passord = $('#confirm-password').val();

    if (con_passord != password) {
        swal({
            type: 'error',
            title: 'Oops...',
            text: 'passwords are not correct',
            footer: '<a href>Why do I have this issue?</a>',
        })
    } else {
        if ($('#gridCheck:checked').length === 0) {

            swal({
                type: 'warning',
                title: 'Agreement Required',
                text: 'Please accept the terms and conditions before proceeding.',
            })
            return false

        } else {
            $.ajax({
                url: "auth_api/UserRegister",
                type: "POST",
                contentType: "application/json",
                data: JSON.stringify({ fullname, email, contact, password }),
                success: function (response) {
                    swal({
                        type: 'success',
                        title: 'Success Message',
                        text: response.message
                    })
                    window.location.href = '/login'
                }, error: function (xhr) {
                    console.log(xhr.responseJSON.message)
                    swal(`${xhr.responseJSON.message}`, 'Error Message', 'error');

                }
            })
        }
    }

})

$('#UserLogin').on('submit',function (e) {
    e.preventDefault();
    let email = $('#email').val();
    let password = $('#password').val();
    $.ajax({
        url: "auth_api/UserLogin",
        type: "POST",
        contentType: "application/json",
        data: JSON.stringify({ email, password }),
        success: function(res) {
            if(res.success==true){
                 
               window.location.href ='/Dashboard'
            }
        },
        error: function (xhr) {
       
           swal({
                type: 'error',
                text: xhr.responseJSON.message,
            })
             console.error('Login failed:', xhr.status, xhr.responseJSON.message);

        }
    })

})



$('#EmployeeLogin').on('submit',function (e) {
    e.preventDefault();
    let email = $('#email').val();
    let password = $('#password').val();
    $.ajax({
        url: "auth_api/EmployeeLogin",
        type: "POST",
        contentType: "application/json",
        data: JSON.stringify({ email, password }),
        success: function(res) {
            if(res.success==true){
                 console.log(res.data)
               window.location.href ='/check'
            }
        },
        error: function (xhr) {
       
           swal({
                type: 'error',
                text: xhr.responseJSON.message,
            })
             console.error('Login failed:', xhr.status, xhr.responseJSON.message);

        }
    })

})