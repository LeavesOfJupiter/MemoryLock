
  const link = document.getElementById("cycling-link");
  const words = ["Explore", "Discover", "Learn More"];
  let index = 0;

  setInterval(() => {
    index = (index + 1) % words.length;
    link.textContent = words[index];
  }, 2000); // Changes every 2 seconds
