# Instagram Followers — JavaScript Async Challenge

## Project Overview

This project was completed as part of the **Frontend Simplified** software development curriculum. The objective was to build an Instagram-style followers interface using vanilla JavaScript, with an emphasis on asynchronous programming, concurrent data fetching, and DOM manipulation.

The challenge required retrieving and displaying 100 follower profiles using a provided mock API, with a target completion time of under 1.5 seconds.

## Technologies Used

- **HTML5** — Page structure and profile markup
- **CSS3** — Styling and layout (provided starter stylesheet)
- **JavaScript (ES6+)** — Asynchronous operations, array methods, and DOM manipulation

## Implementation

The application uses two instructor-provided asynchronous functions:

- `fetchFollowerIds()` — Retrieves an array of 100 follower IDs.
- `fetchUserData(id)` — Retrieves mock profile information for a specific ID.

I implemented an asynchronous `loadFollowers()` function that:

1. Retrieves the follower IDs using `async/await`.
2. Uses `.map()` to initiate the individual profile requests concurrently.
3. Uses `Promise.all()` to wait for all profile data to become available.
4. Dynamically generates follower cards using the provided HTML structure and CSS classes.
5. Inserts the completed profiles into the followers container.

Each profile displays a username, avatar, biography, and a placeholder Remove button.

## Performance

The challenge specified a target of **under 1.5 seconds** to retrieve and render all 100 profiles.

During testing, the application successfully completed the data retrieval and DOM insertion process in approximately **1.318 seconds** in Microsoft Edge.

Additional tests showed some timing variation between browser runs. The implementation uses concurrent requests to avoid the substantial delay that would result from fetching each profile sequentially.

## Key Concepts Practiced

- Asynchronous JavaScript with `async/await`
- Promises and `Promise.all()`
- Concurrent versus sequential operations
- Array `.map()` and `.forEach()`
- Dynamic DOM manipulation
- Browser performance measurement and debugging

## Running the Project

1. Download or clone the repository.
2. Open the `Instagram-Followers` directory.
3. Open `index.html` in a web browser.

No additional packages or build process are required.

## Project Scope and Limitations

This is a coursework demonstration rather than a production Instagram integration.

- Profile information is generated from instructor-provided mock data.
- Avatar images are requested from an external service and may occasionally fail to load.
- Remove buttons are visual placeholders and do not modify follower data.
- The project uses the provided HTML/CSS starter files.
- The implementation focuses on asynchronous data processing and dynamic rendering.

For a production application, additional considerations would include request error handling, safe rendering of untrusted user content, accessible interactive controls, and appropriate API request limits.

## Credits

**Frontend Simplified** — Original challenge, starter HTML/CSS, and simulated data-fetching functions.

**My contribution** — Implemented the asynchronous follower-loading logic, concurrent profile retrieval, dynamic profile rendering, and performance testing.