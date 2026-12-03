# Chuck Norris Jokes Generator

## About the Project

The Chuck Norris Jokes Generator is a simple and interactive web application that generates random Chuck Norris jokes with a single click.

The application uses the Chuck Norris API to fetch random jokes and dynamically displays them on the webpage without requiring a page refresh.

This project was built to practise JavaScript fundamentals, asynchronous programming, API integration, and DOM manipulation.

## Features

- **Random Joke Generation:** Fetches a new random Chuck Norris joke from an external API.
- **Interactive Button:** Users can click the "Load Another" button to generate another joke.
- **Dynamic Content:** Displays jokes dynamically using JavaScript DOM manipulation.
- **Asynchronous API Requests:** Uses JavaScript async/await to handle API requests.
- **Error Handling:** Uses try/catch to handle errors during API requests.
- **Simple Interface:** Features a minimal design with a black and lime-green colour scheme.

## Technologies Used

- **HTML5:** Used to structure the webpage.
- **CSS3:** Used to style the application and create its visual layout.
- **JavaScript (ES6+):** Used to handle user interactions, API requests, and dynamic content updates.
- **Chuck Norris API:** Used to retrieve random jokes.

## API Used

This project uses the free Chuck Norris API:

https://api.chucknorris.io/jokes/random

The API returns a random Chuck Norris joke in JSON format.

## How It Works

1. When the application loads, an initial message is displayed asking the user to load a joke.
2. When the user clicks the "Load Another" button, a JavaScript event listener triggers the `loadjoke()` function.
3. The function uses the `fetch()` method to send a request to the Chuck Norris API.
4. The `async/await` keywords handle the asynchronous API request.
5. The API response is converted into JSON format using the `json()` method.
6. The joke is extracted from the response using the `value` property.
7. JavaScript DOM manipulation updates the webpage and displays the fetched joke.
8. A `try/catch` block handles potential errors during the request.

## Project Structure

```text
Chuck-Norris-Jokes/
│
├── index.html
├── style.css
├── app.js
└── images2.jpg
```

## How to Run the Project

1. Clone this repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Navigate to the project folder.

3. Open `index.html` in your web browser.

4. Click the **Load Another** button to generate random Chuck Norris jokes.

**Note:** An active internet connection is required to fetch jokes from the API.

## What I Learned

Through this project, I gained practical experience with:

- Understanding how APIs work and how to fetch external data.
- Using the JavaScript `fetch()` method.
- Working with asynchronous JavaScript using `async/await`.
- Handling JSON responses from APIs.
- Using `try/catch` for error handling.
- Selecting and updating HTML elements using DOM manipulation.
- Handling button click events using `addEventListener()`.
- Connecting HTML, CSS, and JavaScript files to build an interactive web application.

## Future Improvements

- Add a loading message while fetching jokes.
- Display a user-friendly error message if the API request fails.
- Add a copy-to-clipboard feature for jokes.
- Improve responsiveness for different screen sizes.
- Add animations and transitions for a better user experience.

