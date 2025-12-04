// Navbar Dropdown Handler with improved hover behavior
document.addEventListener("DOMContentLoaded", () => {
  const dropdownTriggers = document.querySelectorAll(".dropdown-trigger")
  const dropdownMenus = document.querySelectorAll(".dropdown-menu")
  let activeDropdown = null
  let hoverTimeout = null

  // Function to show dropdown
  function showDropdown(dropdown, trigger) {
    clearTimeout(hoverTimeout)

    // Hide all other dropdowns
    dropdownMenus.forEach((menu) => {
      if (menu !== dropdown) {
        menu.classList.remove("show")
      }
    })
    dropdownTriggers.forEach((t) => {
      if (t !== trigger) {
        const arrow = t.querySelector(".dropdown-arrow")
        if (arrow) arrow.style.transform = "rotate(0deg)"
      }
    })

    dropdown.classList.add("show")
    const arrow = trigger.querySelector(".dropdown-arrow")
    if (arrow) arrow.style.transform = "rotate(180deg)"
    activeDropdown = dropdown
  }

  // Function to hide dropdown with delay
  function hideDropdown(dropdown, trigger) {
    hoverTimeout = setTimeout(() => {
      if (!dropdown.matches(":hover") && !trigger.matches(":hover")) {
        dropdown.classList.remove("show")
        const arrow = trigger.querySelector(".dropdown-arrow")
        if (arrow) arrow.style.transform = "rotate(0deg)"
        if (activeDropdown === dropdown) {
          activeDropdown = null
        }
      }
    }, 150) // 150ms delay before hiding
  }

  // Set up event listeners for each dropdown trigger
  dropdownTriggers.forEach((trigger) => {
    const dropdownId = trigger.getAttribute("data-dropdown")
    const dropdown = document.getElementById(dropdownId)

    if (!dropdown) return

    // Mouse enter on trigger - show dropdown
    trigger.addEventListener("mouseenter", () => {
      showDropdown(dropdown, trigger)
    })

    // Mouse leave on trigger - start hide timer
    trigger.addEventListener("mouseleave", () => {
      hideDropdown(dropdown, trigger)
    })

    // Mouse enter on dropdown - cancel hide timer
    dropdown.addEventListener("mouseenter", () => {
      clearTimeout(hoverTimeout)
    })

    // Mouse leave on dropdown - start hide timer
    dropdown.addEventListener("mouseleave", () => {
      hideDropdown(dropdown, trigger)
    })

    // Click on trigger (for touch devices)
    trigger.addEventListener("click", (e) => {
      e.preventDefault()
      if (dropdown.classList.contains("show")) {
        dropdown.classList.remove("show")
        const arrow = trigger.querySelector(".dropdown-arrow")
        if (arrow) arrow.style.transform = "rotate(0deg)"
      } else {
        showDropdown(dropdown, trigger)
      }
    })
  })

  // Close dropdowns when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".dropdown-trigger") && !e.target.closest(".dropdown-menu")) {
      dropdownMenus.forEach((menu) => menu.classList.remove("show"))
      dropdownTriggers.forEach((trigger) => {
        const arrow = trigger.querySelector(".dropdown-arrow")
        if (arrow) arrow.style.transform = "rotate(0deg)"
      })
      activeDropdown = null
    }
  })

  // Mobile menu
  const mobileMenuBtn = document.getElementById("mobile-menu-btn")
  const mobileMenuClose = document.getElementById("mobile-menu-close")
  const mobileMenu = document.getElementById("mobile-menu")

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.remove("translate-x-full")
    })
  }

  if (mobileMenuClose && mobileMenu) {
    mobileMenuClose.addEventListener("click", () => {
      mobileMenu.classList.add("translate-x-full")
    })
  }
})

// Scroll reveal animation helper
function initScrollReveal() {
  function reveal() {
    const reveals = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale")
    reveals.forEach((el) => {
      const windowHeight = window.innerHeight
      const elementTop = el.getBoundingClientRect().top
      const elementVisible = 150
      if (elementTop < windowHeight - elementVisible) {
        el.classList.add("active")
      }
    })
  }
  window.addEventListener("scroll", reveal)
  reveal() // Initial check
}

// Auto-initialize on DOM ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initScrollReveal)
} else {
  initScrollReveal()
}
