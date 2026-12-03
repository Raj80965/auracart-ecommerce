document.addEventListener("DOMContentLoaded", () => {
  const cartCountElement = document.getElementById("cart-count");
  const cartButtons = document.querySelectorAll(".btn-cart");
  const detailButtons = document.querySelectorAll(".btn-details");
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  let totalCartItems = 0;

  // Task 1 & Task 2: Update button appearance and increase cart count
  cartButtons.forEach((button) => {
    let itemCount = 0;

    button.addEventListener("click", () => {
      itemCount += 1;
      totalCartItems += 1;

      cartCountElement.textContent = String(totalCartItems);
      button.classList.add("is-added");
      button.textContent = `Added (${itemCount})`;
    });
  });

  // Task 4: Show or hide additional product details
  detailButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const detailsBox = button.nextElementSibling;
      const isHidden = detailsBox.hasAttribute("hidden");

      if (isHidden) {
        detailsBox.removeAttribute("hidden");
        button.setAttribute("aria-expanded", "true");
        button.textContent = "Hide Details";
      } else {
        detailsBox.setAttribute("hidden", "");
        button.setAttribute("aria-expanded", "false");
        button.textContent = "Show Details";
      }
    });
  });

  // Task 3: Handle Contact Form submission with validation
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !email || !message) {
      formFeedback.textContent = "Please fill in your name, email, and message.";
      formFeedback.className = "form-feedback error";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      formFeedback.textContent = "Please enter a valid email address.";
      formFeedback.className = "form-feedback error";
      return;
    }

    formFeedback.textContent = `Thank you, ${name}! Your message has been received.`;
    formFeedback.className = "form-feedback success";
    contactForm.reset();
  });
});

