Earth Kissed | SBA 316: The Document Object Model

Project Overview

**Earth Kissed** is an eco-conscious web application designed to showcase sustainable skincare products while providing a dynamic, interactive user experience. This project demonstrates proficiency in manipulating the Document Object Model (DOM), utilizing the Browser Object Model (BOM), and implementing event-driven programming.

---

## Technical Objectives Met

### 1. DOM Manipulation & Techniques

* **Element Selection:** Utilized both `getElementById` and `querySelector` to efficiently cache and manage DOM elements.
* **Dynamic Content Creation:** Implemented a "Ritual Builder" that allows users to add custom skincare steps to a list using `document.createElement`.
* **Performance Optimization:** Used `DocumentFragment` to batch DOM updates when adding new ritual steps, minimizing page reflows.
* **Structural Navigation:** Demonstrated parent-to-child DOM navigation by accessing `ritualList.children.length` to update the ritual counter in real-time.

### 2. Browser Object Model (BOM)

* **Window Properties:** Used `window.innerWidth` to detect the user's screen size.
* **User Feedback:** Implemented a BOM `alert` to notify users if the application is being viewed on a screen smaller than 600px, ensuring an optimal viewing experience.

### 3. Event-Driven Programming

* **Form Submission:** Registered a `submit` event listener on the Ritual Form, utilizing `event.preventDefault()` to handle data without refreshing the page.
* **Event Delegation:** Implemented event delegation on the `ritual-list` container. This allows users to click on any list item (even those created after the page loads) to toggle a "completed" state via `classList`.

### 4. Form Validation

* **JavaScript Validation:** Created a custom validation check to ensure ritual steps are at least 3 characters long.
* **Visual Feedback:** Dynamic DOM modification is used to change the `borderColor` to red and display a specific error message if validation fails.
* **HTML Attributes:** Integrated built-in HTML validation like `type="email"` and `type="password"` in the login and registration modules to provide a first layer of defense.

---

## Files Included

* `landing.html`: The entry point featuring a video hero section.
* `index.html`: The main dashboard containing the product benefits table and the interactive Ritual Builder.
* `login.html` & `register.html`: User authentication interfaces with structured form layouts.
* `rituals.js`: The logic engine handling all DOM/BOM interactions and event listeners.
* `css/styles.css`: Custom styling for the Earth Kissed brand.

---

## How to Run

1. Clone this repository: `git clone [your-repo-link]`
2. Open `landing.html` in any modern web browser.
3. Navigate to the **Home** page and use the **Ritual Builder** to start adding your skincare steps!