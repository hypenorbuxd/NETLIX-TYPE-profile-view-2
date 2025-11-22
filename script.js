document.addEventListener("DOMContentLoaded", () => {

  // Screens
  const moviesScreen = document.getElementById("moviesScreen");

  // Containers
  const profilesDiv = document.getElementById("profiles");
  const moviesDiv = document.getElementById("movies");
  const profileNameSpan = document.getElementById("profileName");

  // Bio Modal
  const bioModal = document.getElementById("bioModal");
  const bioImg = document.getElementById("bioImg");
  const bioName = document.getElementById("bioName");
  const bioAge = document.getElementById("bioAge");
  const bioEmail = document.getElementById("bioEmail");
  const bioDescription = document.getElementById("bioDescription");
  const closeBtn = document.getElementById("closeBtn");

  // Sample users
  const users = [
    { name: "Alice", age: 25, email: "alice@example.com", description: "Loves action movies.", img: "https://i.pravatar.cc/150?img=1" },
    { name: "Bob", age: 30, email: "bob@example.com", description: "Thriller fan.", img: "https://i.pravatar.cc/150?img=2" },
    { name: "Charlie", age: 22, email: "charlie@example.com", description: "Enjoys comedies.", img: "https://i.pravatar.cc/150?img=3" },
  ];

  // Sample movies
  const moviesList = [
    { title: "Movie 1", img: "https://picsum.photos/150/220?random=1" },
    { title: "Movie 2", img: "https://picsum.photos/150/220?random=2" },
    { title: "Movie 3", img: "https://picsum.photos/150/220?random=3" },
    { title: "Movie 4", img: "https://picsum.photos/150/220?random=4" }
  ];

  // Render profiles
  users.forEach((user, index) => {
    const card = document.createElement("div");
    card.className = "profile-card";
    card.innerHTML = `<img src="${user.img}" alt="${user.name}"><h3>${user.name}</h3>`;
    card.addEventListener("click", () => showBio(index));
    profilesDiv.appendChild(card);
  });

  // Show bio modal
  function showBio(index) {
    const user = users[index];
    bioImg.src = user.img;
    bioName.textContent = user.name;
    bioAge.textContent = "Age: " + user.age;
    bioEmail.textContent = "Email: " + user.email;
    bioDescription.textContent = user.description;
    bioModal.style.display = "flex";

    // After 1.5 seconds, close modal and go to movies
    setTimeout(() => {
      bioModal.style.display = "none";
      profileNameSpan.textContent = user.name;
      moviesScreen.classList.remove("hidden");
      renderMovies();
    }, 1500);
  }

  // Close modal manually
  closeBtn.addEventListener("click", () => bioModal.style.display = "none");

  // Close modal on clicking outside
  window.addEventListener("click", e => {
    if (e.target === bioModal) bioModal.style.display = "none";
  });

  // Render movies
  function renderMovies() {
    moviesDiv.innerHTML = "";
    moviesList.forEach(movie => {
      const card = document.createElement("div");
      card.className = "movie-card";
      card.innerHTML = `<img src="${movie.img}" alt="${movie.title}"><p>${movie.title}</p>`;
      moviesDiv.appendChild(card);
    });
  }

});
