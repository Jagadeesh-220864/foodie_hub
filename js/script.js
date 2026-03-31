$(document).ready(function() {
    // 1. Hide loader after page load
    setTimeout(function() {
        $('#loader-wrapper').fadeOut('slow', function() {
            $(this).remove();
        });
    }, 1200);

    // 2. Dark/Light Mode Toggle
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        $('body').addClass('dark-mode');
        $('#theme-toggle-icon').removeClass('fa-moon').addClass('fa-sun');
    }

    $('#theme-toggle').click(function(e) {
        e.preventDefault();
        $('body').toggleClass('dark-mode');
        
        // Add smooth scale animation to icon
        $('#theme-toggle-icon').css('transform', 'scale(0.5)');
        setTimeout(function() {
            let theme = 'light';
            if ($('body').hasClass('dark-mode')) {
                theme = 'dark';
                $('#theme-toggle-icon').removeClass('fa-moon').addClass('fa-sun');
            } else {
                $('#theme-toggle-icon').removeClass('fa-sun').addClass('fa-moon');
            }
            localStorage.setItem('theme', theme);
            $('#theme-toggle-icon').css('transform', 'scale(1)');
        }, 150);
    });

    // 3. Smooth Scrolling for anchor links
    $('a.nav-link').on('click', function(event) {
        if (this.hash !== "") {
            var hash = this.hash;
            var target = $(hash);
            if(target.length) {
                event.preventDefault();
                $('html, body').animate({
                    scrollTop: target.offset().top - 70
                }, 800, 'swing');
                
                // Active state
                $('.nav-link').removeClass('active');
                $(this).addClass('active');
                
                // Close mobile menu if open
                if ($('.navbar-collapse').hasClass('show')) {
                    $('.navbar-toggler').click();
                }
            }
        }
    });

    // 4. Filtering Menu Items (Menu Page)
    $(document).on('click', '.filter-btn', function() {
        var filterValue = $(this).attr('data-filter');
        
        // Active button styling
        $('.filter-btn').removeClass('active btn-primary').addClass('btn-outline-primary');
        $(this).removeClass('btn-outline-primary').addClass('active btn-primary');

        if(filterValue === 'all') {
            $('.menu-item').fadeIn(500);
        } else {
            $('.menu-item').not('.' + filterValue).fadeOut(300, function() {
                $('.menu-item').filter('.' + filterValue).fadeIn(500);
            });
        }
    });

    // 5. Add to Cart Toast & Animation
    $(document).on('click', '.add-to-cart', function() {
        var itemName = $(this).data('item');
        var btn = $(this);
        
        // Button animation effect
        btn.html('<i class="fas fa-spinner fa-spin"></i> Adding...').addClass('disabled');
        
        setTimeout(function() {
            btn.html('<i class="fas fa-check"></i> Added').removeClass('disabled').removeClass('btn-primary').addClass('btn-success');
            
            // Show toast using Bootstrap 5 API
            $('#cartToastBody').text(itemName + " has been added to your cart!");
            var toastEl = document.getElementById('cartToast');
            if (toastEl) {
                var toast = new bootstrap.Toast(toastEl, { autohide: true, delay: 3000 });
                toast.show();
            }
            
            // Revert button back after a while
            setTimeout(function() {
                btn.html('Add to Cart').removeClass('btn-success').addClass('btn-primary');
            }, 3000);
            
        }, 600);
    });

    // 6. Contact Form Validation (Contact Page)
    $('#contactForm').submit(function(e) {
        e.preventDefault();
        
        var name = $('#name').val().trim();
        var email = $('#email').val().trim();
        var subject = $('#subject').val().trim();
        var message = $('#message').val().trim();
        var isValid = true;

        if (name === '') {
            $('#nameError').text('Name is required.').slideDown();
            isValid = false;
        } else {
            $('#nameError').slideUp();
        }

        if (email === '') {
            $('#emailError').text('Email is required.').slideDown();
            isValid = false;
        } else if (!isValidEmail(email)) {
            $('#emailError').text('Please enter a valid email address.').slideDown();
            isValid = false;
        } else {
            $('#emailError').slideUp();
        }
        
        if (subject === '') {
            $('#subjectError').text('Subject is required.').slideDown();
            isValid = false;
        } else {
            $('#subjectError').slideUp();
        }

        if (message === '') {
            $('#messageError').text('Message is required.').slideDown();
            isValid = false;
        } else {
            $('#messageError').slideUp();
        }

        if (isValid) {
            var formBtn = $(this).find('button[type="submit"]');
            formBtn.html('<i class="fas fa-spinner fa-spin"></i> Sending...').prop('disabled', true);
            
            // Simulate network request
            setTimeout(function() {
                $('#contactForm').slideUp(500, function() {
                    $('#formSuccess').fadeIn(800);
                });
            }, 1000);
        }
    });

    function isValidEmail(email) {
        var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(email);
    }

    // 7. Search Bar Filtering (Menu Page)
    $('#searchInput').on('keyup', function() {
        var value = $(this).val().toLowerCase();
        $('.menu-item').filter(function() {
            var itemText = $(this).find('.card-title').text().toLowerCase();
            var itemDesc = $(this).find('.card-text').text().toLowerCase();
            $(this).toggle(itemText.indexOf(value) > -1 || itemDesc.indexOf(value) > -1);
        });
    });
    
    // 8. Navbar Sticky background change on scroll
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('bg-white shadow-sm').removeClass('bg-transparent');
            if ($('body').hasClass('dark-mode')) {
                $('.navbar').addClass('bg-dark').removeClass('bg-white');
            }
        } else {
            // Keep transparent only on home page hero section if desired
            // For now, keeping styling consistent
        }
    });
});
