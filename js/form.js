document.addEventListener("DOMContentLoaded", function () {
    // 1. Target elements (Make sure your main button has the ID 'openModalBtn' or change the selector here)
    // For your existing button, you can just add id="openModalBtn" to it in your template.
    const openModalBtn = document.getElementById("openModalBtn") || document.querySelector(".enquire-btn");
    const modal = document.getElementById("enquiryModal");
    const closeModalBtn = document.getElementById("closeModalBtn");

    // 2. Open Modal Function
    if (openModalBtn && modal) {
        openModalBtn.addEventListener("click", function (e) {
            e.preventDefault(); // Stop default anchor jump behaviour
            modal.classList.add("is-active");
            document.body.style.overflow = "hidden"; // Prevent page behind from scrolling
        });
    }

    // 3. Close Modal Functions (X click or Backdrop click)
    function closeModal() {
        modal.classList.remove("is-active");
        document.body.style.overflow = "auto"; // Restore page scroll
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", closeModal);
    }

    window.addEventListener("click", function (e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // 4. Form Submission Handling
    const form = document.getElementById("enquiryForm");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            
            // Collect Form Data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            
            console.log("Enquiry Form Submitted Data:", data);
            
            // Optional: Insert your backend API / Formspree / Email delivery service logic here
            
            alert("Thank you! Your enquiry has been received.");
            form.reset();
            closeModal();
        });
    }
});