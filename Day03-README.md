Day 03 -

Task - Frontend Navigation and View Switching 

I learned JavaScript fundamentals and explored DOM manipulation. I understood how to select HTML elements using DOM methods and modify their content and CSS properties. I also learned about event handling using addEventListener() and implemented click events. As a practical task, I completed login and registration page navigation using JavaScript by showing and hiding sections dynamically

JavaScript Fundamentals, DOM Manipulation & Event Handling
Revision Notes
1. JavaScript Fundamentals
Q1. What is JavaScript?

JavaScript is a programming language used to make web pages interactive and dynamic.
- HTML provides structure.
- CSS provides styling.
- JavaScript provides functionality.
Q2. What are variables in JavaScript?

Variables are containers used to store data values.

JavaScript provides three ways to declare variables:
- var – Function-scoped; can be redeclared and reassigned.
- let – Block-scoped; can be reassigned but not redeclared in the same scope.
- const – Block-scoped; cannot be reassigned.
Q3. What are data types in JavaScript?

Data types define the type of value stored in a variable.
- Primitive: String, Number, Boolean, Undefined, Null, BigInt and Symbol.
- Non-primitive: Object, Array and Function.
Q4. What are functions in JavaScript?

A function is a reusable block of code designed to perform a specific task. Functions help reduce code repetition and improve reusability.

Q5. What are conditional statements and loops?
- Conditional statements execute code based on conditions. Examples: if, else, else if, switch.
- Loops execute a block of code repeatedly. Examples: for, while, do-while, for...of and for...in.

2. DOM Manipulation
Q6. What is DOM in JavaScript?

DOM stands for Document Object Model.

It is a programming interface that represents an HTML document as a tree of objects. JavaScript uses DOM to access, modify, add and delete HTML elements dynamically.

Q7. Why do we use DOM manipulation?

DOM manipulation allows JavaScript to interact with HTML elements without reloading the entire webpage.

Main uses:
1. Selecting HTML elements.
2. Changing text and HTML content.
3. Modifying CSS properties.
4. Handling user interactions.
5. Creating and deleting HTML elements.
6. Updating webpage content dynamically.
Q8. What are DOM selection methods?

DOM selection methods are used to select HTML elements so JavaScript can manipulate them.
Method	Purpose
getElementById()	Selects an element by ID
getElementsByClassName()	Selects elements by class
getElementsByTagName()	Selects elements by tag
querySelector()	Selects the first matching element
querySelectorAll()	Selects all matching elements

Q9. How can we modify HTML content using JavaScript?

JavaScript provides three important properties:
- innerHTML – Reads or changes HTML content, including HTML tags.
- textContent – Reads or changes text content, including hidden text.
- innerText – Reads or changes rendered text.
Q10. How can we modify CSS using JavaScript?

JavaScript allows us to change CSS properties dynamically using the style property.

We can also use classList to manage CSS classes.

Important methods:
- classList.add() – Adds a CSS class.
- classList.remove() – Removes a CSS class.
- classList.toggle() – Adds or removes a CSS class.
- classList.contains() – Checks whether a class exists.

3. Event Handling
Q11. What is event handling in JavaScript?

Event handling is the process of detecting and responding to user actions or browser events.

Examples:
- Clicking a button.
- Typing in an input field.
- Submitting a form.
- Moving the mouse.
- Loading a webpage.
Q12. What is addEventListener() in JavaScript?

addEventListener() is a DOM method used to attach an event handler to an HTML element.

It executes a specified function whenever a particular event occurs.

It accepts two main arguments:
1. Event name – Such as click, submit or keydown.
2. Callback function – The function that executes when the event occurs.
Why do we use addEventListener()?
- Keeps HTML and JavaScript separate.
- Allows multiple event listeners on the same element.
- Makes code easier to maintain.
- Supports event propagation.
Q13. What are the commonly used JavaScript events?
Event	Description
click	When an element is clicked
dblclick	When an element is double-clicked
mouseover	When mouse enters an element
mouseout	When mouse leaves an element
keydown	When a keyboard key is pressed
keyup	When a keyboard key is released
input	When input value changes
change	When an input value is committed
submit	When a form is submitted
load	When a resource finishes loading

Q14. What is an event object in JavaScript?

An event object contains information about an event that has occurred. It is automatically passed to the event handler.

Important properties and methods:
- event.target – Element where the event originated.
- event.currentTarget – Element whose listener is currently executing.
- event.type – Type of event.
- event.key – Keyboard key pressed.
- preventDefault() – Prevents default browser behaviour.
- stopPropagation() – Stops further event propagation.

4. Practical Implementation
Q15. How can we navigate between login and registration sections using JavaScript?

We can use DOM manipulation and event handling to show and hide login and registration sections dynamically.

Steps:
1. Create separate login and registration sections in the same HTML document.
2. Select both sections using DOM methods.
3. Select their respective navigation buttons.
4. Attach click events using addEventListener().
5. When Register is clicked, hide the login section and display the registration section.
6. When Login is clicked, hide registration and display the login section.
Q16. Does showing and hiding sections reload the entire webpage?

No. Showing and hiding sections using DOM manipulation does not reload the webpage.

JavaScript only changes the CSS display property of existing HTML elements.
- display: none – Hides an element and removes its layout space.
- display: block – Displays an element as a block.
- visibility: hidden – Hides an element but preserves its layout space.
Q17. What is the difference between DOM manipulation and event handling?
DOM Manipulation	Event Handling
Modifies HTML elements	Responds to user actions
Changes content and styling	Detects events
Uses DOM methods and properties	Uses event listeners
Example: Changing text color	Example: Button click

Revision priority: Focus on DOM selection methods, content modification, CSS manipulation, addEventListener(), event objects, and your login-registration navigation task. These are the main concepts covered in your practical work.

Working time - 11:30 to 3:30