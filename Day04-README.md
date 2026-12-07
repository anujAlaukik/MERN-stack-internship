Day 04 -

Task - Add validation to login and registration forms. 

Today, I revised the following JavaScript concepts:
DOM Manipulation using querySelector().
Getting user input using the .value property.
Conditional statements (if-else).
Arrow functions.
Event handling using addEventListener().
Regular Expressions (Regex) for email validation.
String methods like .trim().
Creating HTML elements dynamically using document.createElement().
Updating HTML content using textContent and appendChild().

Practical Implementation -

Today, I worked on client-side form validation for my Student Task Manager project.
I implemented:
Email format validation using Regex.
Password validation (minimum 6 characters).
Confirm password validation to check whether both passwords match.
Displaying success and error messages dynamically.
Reading input values from HTML forms using JavaScript.

JavaScript Revision – Question & Answer Notes
1. DOM Manipulation
Q1. What is DOM manipulation?

DOM manipulation is the process of accessing and modifying HTML elements, content, attributes, and styles using JavaScript.

Q2. What is querySelector()?
- querySelector() is used to select the first HTML element that matches a CSS selector.
- It can select elements using IDs, classes, and tag names.
- If no matching element is found, it returns null.
2. Getting User Input
Q3. How can we get user input in JavaScript?

We can get user input using the .value property of an HTML input element.
- It retrieves the value entered by the user.
- It is commonly used in forms, login pages, and registration pages.
Q4. What is the difference between textContent and value?
textContent	value
Gets or changes an element's text content.	Gets or changes an input field's value.
Used with elements like p and div.	Used with input and textarea elements.

3. Conditional Statements
Q5. What are conditional statements in JavaScript?

Conditional statements are used to execute different blocks of code depending on whether a condition is true or false.

Q6. What is an if-else statement?
- if executes code when the condition is true.
- else executes code when the condition is false.
- It is commonly used for form validation and decision-making.
4. Arrow Functions
Q7. What are arrow functions in JavaScript?

Arrow functions are a shorter way of writing functions in JavaScript.
- They use the => syntax.
- They make code shorter and easier to read.
- They are commonly used in event handling and callbacks.
5. Event Handling
Q8. What is event handling in JavaScript?

Event handling is the process of responding to user actions such as clicking a button, typing, submitting a form, or moving the mouse.

Q9. What is addEventListener()?
- It is used to attach an event handler to an HTML element.
- It executes a function when a specified event occurs.
- Common events include click, input, change, and submit.
6. Regular Expressions and String Methods
Q10. What is a Regular Expression (Regex)?

A Regular Expression is a pattern used to search, match, and validate text.
- It is commonly used for email, phone number, and password validation.
- It helps check whether user input follows a required format.
Q11. How is Regex used for email validation?

Regex checks whether an email address follows a specified pattern, such as having a username, @ symbol, domain name, and extension.

Q12. What is the trim() method?
- trim() is a JavaScript string method.
- It removes whitespace from the beginning and end of a string.
- It is useful for cleaning user input before validation.
7. Dynamic HTML Elements
Q13. What is document.createElement()?

It is used to create a new HTML element dynamically using JavaScript.
- It creates elements such as div, p, button, and li.
- The created element can be customized before adding it to the webpage.
Q14. What is appendChild()?
- appendChild() is used to add a newly created or existing element inside another HTML element.
- It adds the element as the last child of the parent element.
Q15. How can we update HTML content dynamically?

We can use textContent to update the text of an HTML element and appendChild() to add new elements to the webpage without manually changing the HTML file.

Working time - 12:30 to 5:00