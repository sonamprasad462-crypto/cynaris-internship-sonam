// ==========================================
// WEEK 2 - DAY 3: JAVASCRIPT FUNDAMENTALS
// ==========================================

// TASK 1: Ten ES6+ Arrow Functions

// 1. Greeting with default parameter
const greet = (name = "Guest") => `Hello, ${name}!`;

// 2. Add two numbers
const add = (a = 0, b = 0) => a + b;

// 3. Multiply two numbers
const multiply = (a = 1, b = 1) => a * b;

// 4. Calculate square
const square = (number = 0) => number ** 2;

// 5. Check even number
const isEven = (number = 0) => number % 2 === 0;

// 6. Find largest number using rest parameter
const findMax = (...numbers) => Math.max(...numbers);

// 7. Calculate sum using rest parameter
const sum = (...numbers) =>
  numbers.reduce((total, number) => total + number, 0);

// 8. Convert names to uppercase
const convertToUppercase = (...names) =>
  names.map((name) => name.toUpperCase());

// 9. Merge arrays using spread operator
const mergeArrays = (firstArray = [], secondArray = []) => [
  ...firstArray,
  ...secondArray,
];

// 10. Create a student object using spread
const updateStudent = (student, updates = {}) => ({
  ...student,
  ...updates,
});

// Demonstrate all ten functions
console.log("1. Greeting:", greet("Sonam"));
console.log("2. Addition:", add(10, 20));
console.log("3. Multiplication:", multiply(5, 4));
console.log("4. Square:", square(6));
console.log("5. Is Even:", isEven(8));
console.log("6. Maximum:", findMax(10, 50, 30, 90));
console.log("7. Sum:", sum(10, 20, 30));
console.log("8. Uppercase:", convertToUppercase("sonam", "rahul"));
console.log("9. Merged Arrays:", mergeArrays([1, 2], [3, 4]));
console.log(
  "10. Updated Student:",
  updateStudent({ name: "Sonam", age: 21 }, { age: 22 }),
);

// ==========================================
// TASK 2: Promise with then() and catch()
// ==========================================

const getPromiseData = () => {
  return new Promise((resolve, reject) => {
    const success = true;

    if (success) {
      resolve("Promise executed successfully!");
    } else {
      reject(new Error("Promise failed!"));
    }
  });
};

getPromiseData()
  .then((message) => console.log("Promise:", message))
  .catch((error) => console.error("Promise Error:", error.message));

// ==========================================
// TASK 3: Fetch API using async/await
// ==========================================

const fetchPosts = async () => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_limit=5",
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const posts = await response.json();

    console.log("Fetched Posts:", posts);

    // Display results on the webpage if the element exists
    const postsContainer = document.getElementById("posts-container");

    if (postsContainer) {
      postsContainer.innerHTML = posts
        .map(
          (post) => `
            <article>
              <h3>${post.title}</h3>
              <p>${post.body}</p>
            </article>
          `,
        )
        .join("");
    }
  } catch (error) {
    console.error("Unable to fetch posts:", error.message);

    const postsContainer = document.getElementById("posts-container");

    if (postsContainer) {
      postsContainer.textContent =
        "Unable to load posts. Please try again later.";
    }
  }
};

// ==========================================
// TASK 4: Promise-based fetch with then/catch
// ==========================================

const fetchPostsWithPromise = () => {
  return fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((posts) => {
      console.log("Posts using Promise:", posts);
      return posts;
    })
    .catch((error) => {
      console.error("Promise Fetch Error:", error.message);
    });
};

// Run API examples
fetchPosts();
fetchPostsWithPromise();
