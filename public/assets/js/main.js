$(function () {
    'use strict';

    // Smooth scroll for elements with the class `smooth-animation`
    $(document).on('click', '.smooth-animation', function (event) {
        event.preventDefault();
        $('html, body').animate({
            scrollTop: $($.attr(this, 'href')).offset().top
        }, 200);
    });

    // Initialize Select2 and Flatpickr dynamically
    $(function () {
        $(document).on('shown.bs.modal', function (e) {
            const modal = $(e.target);
            modal.find('.js-example-basic-single').select2({
                dropdownParent: modal,
                placeholder: 'Select an option',
            });
        });

        flatpickr("#fromdate", {dateFormat: "Y-m-d"});
        flatpickr("#todate", {dateFormat: "Y-m-d"});
        flatpickr("#date", {dateFormat: "Y-m-d"});
        flatpickr("#time", {enableTime: true, noCalendar: true, dateFormat: "H:i"});

        const timeSelect = document.getElementById('time');
        const dateInputs = document.querySelectorAll('.date-input');
        const toggleDateInputs = () => {
            dateInputs.forEach(input => input.style.display = (timeSelect.value === 'custom' ? 'block' : 'none'));
        };
        toggleDateInputs();
        $(timeSelect).on('change', toggleDateInputs);
    });


});