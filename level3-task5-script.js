// Get references to DOM elements
const fetchPostsBtn = document.getElementById("fetchPostsBtn");
const fetchUsersBtn = document.getElementById("fetchUsersBtn");
const fetchPhotosBtn = document.getElementById("fetchPhotosBtn");
const clearBtn = document.getElementById("clearBtn");
const dataContainer = document.getElementById("dataContainer");
const loadingIndicator = document.getElementById("loadingIndicator");

// API base URL
const API_BASE_URL = "https://jsonplaceholder.typicode.com";

// Function to show loading indicator
function showLoading() {
  loadingIndicator.style.display = "block";
  dataContainer.innerHTML = "";
}

// Function to hide loading indicator
function hideLoading() {
  loadingIndicator.style.display = "none";
}

// Function to display error message
function displayError(message) {
  dataContainer.innerHTML = `
        <div class="placeholder">
            <div class="placeholder-icon">❌</div>
            <h3>Error!</h3>
            <p>${message}</p>
        </div>
    `;
}

// Function to fetch and display posts
async function fetchPosts() {
  showLoading();

  try {
    const response = await fetch(`${API_BASE_URL}/posts?_limit=9`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const posts = await response.json();
    hideLoading();
    displayPosts(posts);
  } catch (error) {
    hideLoading();
    displayError(`Failed to fetch posts: ${error.message}`);
    console.error("Error fetching posts:", error);
  }
}

// Function to display posts in the DOM
function displayPosts(posts) {
  dataContainer.innerHTML = "";

  posts.forEach((post) => {
    const postCard = document.createElement("div");
    postCard.className = "post-card";
    postCard.innerHTML = `
            <span class="post-id">Post #${post.id}</span>
            <h3>${post.title}</h3>
            <p>${post.body}</p>
        `;
    dataContainer.appendChild(postCard);
  });
}

// Function to fetch and display users
async function fetchUsers() {
  showLoading();

  try {
    const response = await fetch(`${API_BASE_URL}/users`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const users = await response.json();
    hideLoading();
    displayUsers(users);
  } catch (error) {
    hideLoading();
    displayError(`Failed to fetch users: ${error.message}`);
    console.error("Error fetching users:", error);
  }
}

// Function to display users in the DOM
function displayUsers(users) {
  dataContainer.innerHTML = "";

  users.forEach((user) => {
    const userCard = document.createElement("div");
    userCard.className = "user-card";
    userCard.innerHTML = `
            <div class="user-icon">👤</div>
            <h3>${user.name}</h3>
            <div class="user-info"><strong>Username:</strong> ${user.username}</div>
            <div class="user-info"><strong>Email:</strong> ${user.email}</div>
            <div class="user-info"><strong>Phone:</strong> ${user.phone}</div>
            <div class="user-info"><strong>Website:</strong> ${user.website}</div>
            <div class="user-info"><strong>Company:</strong> ${user.company.name}</div>
            <div class="user-info"><strong>City:</strong> ${user.address.city}</div>
        `;
    dataContainer.appendChild(userCard);
  });
}

// Fetch photos from Picsum API
async function fetchPhotos() {
  showLoading();

  try {
    const response = await fetch(
      "https://picsum.photos/v2/list?page=1&limit=12"
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const photos = await response.json();
    hideLoading();
    displayPhotos(photos);
  } catch (error) {
    hideLoading();
    displayError(`Failed to fetch photos: ${error.message}`);
    console.error("Error fetching photos:", error);
  }
}

// Display photos
function displayPhotos(photos) {
  dataContainer.innerHTML = "";

  photos.forEach((photo) => {
    const photoCard = document.createElement("div");
    photoCard.className = "photo-card";
    photoCard.innerHTML = `
            <img src="https://picsum.photos/id/${photo.id}/200/200" alt="${photo.author}">
            <h4>By ${photo.author}</h4>
        `;
    dataContainer.appendChild(photoCard);
  });
}

// Function to clear the data container
function clearData() {
  dataContainer.innerHTML = `
        <div class="placeholder">
            <div class="placeholder-icon">🚀</div>
            <h3>Click a button above to fetch data!</h3>
            <p>Select from posts, users, or photos to see API integration in action.</p>
        </div>
    `;
}

// Add event listeners to buttons
fetchPostsBtn.addEventListener("click", fetchPosts);
fetchUsersBtn.addEventListener("click", fetchUsers);
fetchPhotosBtn.addEventListener("click", fetchPhotos);
clearBtn.addEventListener("click", clearData);

// Log initialization
console.log("API Integration Demo Loaded!");
console.log("Available endpoints:");
console.log("- Posts: " + API_BASE_URL + "/posts");
console.log("- Users: " + API_BASE_URL + "/users");
console.log("- Photos: " + API_BASE_URL + "/photos");

// Alternative implementation using .then() instead of async/await
// Uncomment below to see the .then() approach

/*
function fetchPostsWithThen() {
    showLoading();
    
    fetch(`${API_BASE_URL}/posts?_limit=9`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(posts => {
            hideLoading();
            displayPosts(posts);
        })
        .catch(error => {
            hideLoading();
            displayError(`Failed to fetch posts: ${error.message}`);
            console.error('Error fetching posts:', error);
        });
}
*/
