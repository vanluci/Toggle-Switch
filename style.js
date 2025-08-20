/*  CSS SECTION  */
const style = document.createElement("style");
style.textContent = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
  }

  body {
    background: url('myphoto.png') no-repeat center center/cover; /* 🔹 Replace 'myphoto.png' with your own */
    color: #222;
    transition: background 0.3s, color 0.3s;
    position: relative;
    min-height: 100vh;
  }

  /* Overlay to make text readable */
  .overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(255,255,255,0.7); /* light mode overlay */
    z-index: -1;
    transition: background 0.3s;
  }

  .container {
    max-width: 800px;
    margin: 50px auto;
    padding: 20px;
    text-align: center;
    position: relative;
    z-index: 1;
  }

  header {
    margin-bottom: 20px;
  }

  .name-section {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;  /* Increased from 15px */
    margin-bottom: 25px;  /* Increased from 20px */
  }

  .profile-picture {
    display: inline-block;
  }

  .profile-picture img {
    width: 100px;  /* Increased from 80px */
    height: 100px; /* Increased from 80px */
    border-radius: 50%;
    border: 3px solid #0078ff;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    object-fit: cover;
    vertical-align: middle;
  }

  .profile-picture img:hover {
    transform: scale(1.1);
    box-shadow: 0 0 20px rgba(0, 120, 255, 0.4);
  }

  header h1 {
    display: inline-block;
    margin: 0;
    font-size: 2.2rem;
    font-weight: bold;
  }

  header p {
    font-size: 1rem;
    color: gray;
  }

  section {
    margin: 30px 0;
  }

  h2 {
    margin-bottom: 10px;
  }

  .skills {
    position: relative;
    text-align: center;
    padding-top: 50px; /* Make space for the heading */
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 20px;
    margin: 30px 0;
  }

  .skills h2 {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    margin-bottom: 20px;
    font-size: 1.8rem;
    color: #333;
  }

  .skills span {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: #fff;
    width: 80px;
    height: 80px;
    border-radius: 50%;
    font-size: 0.8rem;
    transition: all 0.3s ease;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }

  /* Individual skill colors */
  .skills span:nth-child(2) { /* HTML */
    background: #ff4444;
  }

  .skills span:nth-child(3) { /* CSS */
    background: #ff8c00;
  }

  .skills span:nth-child(4) { /* JavaScript */
    background: #ffd700;
    color: #333; /* Darker text for better contrast on yellow */
  }

  .skills span:nth-child(5) { /* PHP */
    background: #4CAF50;
  }

  .skills span:nth-child(6) { /* MySQL */
    background: #8e44ad;
  }

  .skills span:hover {
    transform: translateY(-5px) scale(1.05);
  }

  /* Update hover effects for each color */
  .skills span:nth-child(2):hover {
    box-shadow: 0 5px 15px rgba(255, 68, 68, 0.4);
  }

  .skills span:nth-child(3):hover {
    box-shadow: 0 5px 15px rgba(255, 140, 0, 0.4);
  }

  .skills span:nth-child(4):hover {
    box-shadow: 0 5px 15px rgba(255, 215, 0, 0.4);
  }

  .skills span:nth-child(5):hover {
    box-shadow: 0 5px 15px rgba(76, 175, 80, 0.4);
  }

  .skills span:nth-child(6):hover {
    box-shadow: 0 5px 15px rgba(142, 68, 173, 0.4);
  }

  /* Update dark theme for skills */
  body.dark .skills span {
    background: #0078ff;  /* Changed to match toggle switch blue */
    color: #fff;
    box-shadow: 0 2px 10px rgba(0, 120, 255, 0.2);
  }

  body.dark .skills span:hover {
    background: #0088ff;  /* Slightly lighter blue on hover */
    box-shadow: 0 5px 15px rgba(0, 120, 255, 0.4);
    transform: translateY(-5px) scale(1.05);
  }

  /* Update dark theme border color for profile picture */
  body.dark .profile-picture img {
    border-color: #0078ff;  /* Changed to match toggle switch blue */
  }

  body.dark .profile-picture img:hover {
    box-shadow: 0 0 20px rgba(0, 120, 255, 0.5);
  }

  /* Update dark theme headings */
  body.dark .skills h2 {
    color: #fff;
  }

  /* Update dark theme text color for JavaScript skill (was darker for yellow bg) */
  body.dark .skills span:nth-child(4) {
    color: #fff;
  }

  footer {
    margin-top: 20px; /* Reduced from 30px */
    font-size: 0.75rem; /* Reduced from 0.9rem */
    color: gray;
    letter-spacing: -0.2px; /* Added to compress text slightly */
    line-height: 1.2; /* Added to reduce line height */
    padding: 10px;
  }

  footer p {
    margin: 0;
    transform: scale(0.98); /* Slightly compress the text */
  }

  body.dark footer {
    color: #ccc;
  }

  /* ---------- Toggle Switch ---------- */
  .toggle-container {
    position: absolute;
    top: 20px;
    right: 20px;
    z-index: 2;
  }

  .toggle-switch {
    position: relative;
    display: inline-block;
    width: 60px;
    height: 34px;
  }

  .toggle-switch input {
    display: none;
  }

  .slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    transition: 0.4s;
    border-radius: 34px;
  }

  .slider:before {
    position: absolute;
    content: "";
    height: 26px;
    width: 26px;
    border-radius: 50%;
    left: 4px;
    bottom: 4px;
    background-color: white;
    transition: 0.4s;
  }

  input:checked + .slider {
    background-color: #0078ff;
  }

  input:checked + .slider:before {
    transform: translateX(26px);
  }

  /* ---------- Dark Theme ---------- */
  body.dark {
    color: #eee;
  }

  body.dark footer {
    color: #ccc;
  }

  body.dark .overlay {
    background: rgba(0,0,0,0.7); /* dark mode overlay */
  }
`;
document.head.appendChild(style);

/*  JS SECTION  */
window.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("theme-toggle");
  const body = document.body;

  toggle.addEventListener("change", () => {
    body.classList.toggle("dark");
  });
});
