Chester Task Manager

By: Muhammad Musa Asim (101014429)

GOALS: 

making an interactive task manager that was fun to use, tests my skills and summarizes what I had learned in Web Programming into one.



USED:
HTML
CSS
JavaScript
PHP
PHP Sessions
localStorage
FileReader API
XAMPP



FEATURES:

Chester!
User Authentication
CRUD Operations
Task Timers
Statistics Dashboard
Theme Manager
Task Image Uploads
Separate User Task Storage


CHALLENGES:

Image Uploads:
Implementing image uploads was challenging because large files could exceed localStorage limits, so file size validation was added to prevent storage errors.

User Authentication:
Authentication was added using PHP sessions to ensure that only authorized users could access the task manager.

Task Persistence:
Making tasks remain available after refreshing the page was solved using localStorage and JSON serialization.

Countdown Timers:
Keeping timers updated in real time was accomplished using JavaScript's setInterval() function.

Theme Customization:
Allowing users to switch themes and personalize backgrounds required combining CSS styling with JavaScript event handling.

Statistics Tracking:
Calculating completion rates and keeping statistics accurate was handled by dynamically recalculating values whenever tasks changed.
