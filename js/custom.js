// Example starter JavaScript for disabling form submissions if there are invalid fields
    (function () {
        'use strict';

        // Fetch the form we want to apply custom Bootstrap validation styles to
        const form = document.getElementById('contributionForm');

        // Add event listener for form submission
        form.addEventListener('submit', function (event) {
            if (!form.checkValidity()) {
                event.preventDefault(); // Stop form from submitting
                event.stopPropagation(); // Stop event propagation
            }

            // Add the Bootstrap class to show validation feedback
            form.classList.add('was-validated');
        }, false);
    })();