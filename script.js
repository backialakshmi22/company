// Cart functionality using browser local storage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${name} added to cart.`);
}

function updateCartCount() {
  const countElement = document.getElementById("cart-count");
  if (countElement) countElement.textContent = cart.length;
}

function showCart() {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }
  let summary = "Cart Summary:\n\n";
  let total = 0;
  cart.forEach((item, i) => {
    summary += `${i + 1}. ${item.name} - ₹${item.price}\n`;
    total += item.price;
  });
  summary += `\nTotal: ₹${total}`;
  summary += "\n\nClick OK to continue to checkout.";
  alert(summary);
}

  const images = [
    'images/image1.jpg',
    'images/image2.jpg',
    'images/image3.jpg'
  ];

  let currentIndex = 0;
  const slider = document.getElementById('slideImage');

  function changeImage() {
    currentIndex = (currentIndex + 1) % images.length;
    slider.style.opacity = 0;

    setTimeout(() => {
      slider.src = images[currentIndex];
      slider.style.opacity = 1;
    }, 400);
  }

  setInterval(changeImage, 3000);


// DOM load actions
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();

  // Contact form handler
  const contactForm = document.querySelector("form");
  if (contactForm && contactForm.name && contactForm.email && contactForm.message) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const phone = contactForm.phone ? contactForm.phone.value.trim() : "";
      const message = contactForm.message.value.trim();

      if (!name || !email || !message || (contactForm.phone && !phone)) {
        alert("Please fill out all fields.");
        return;
      }

      alert(`Thank you, ${name}! Your message has been sent.`);
      contactForm.reset();
    });
  }

  // Attach search event if search bar exists
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", searchProducts);
  }
});

// Product search
function searchProducts() {
  const input = document.getElementById("search-input");
  const query = input.value.toLowerCase();
  const items = document.querySelectorAll(".product");
  let found = false;

  items.forEach(item => {
    const title = item.querySelector("h4").textContent.toLowerCase();
    if (title.includes(query)) {
      item.style.display = "block";
      found = true;
    } else {
      item.style.display = "none";
    }
  });

  if (!found && items.length > 0) {
    alert("No products found.");
  }
}

    

