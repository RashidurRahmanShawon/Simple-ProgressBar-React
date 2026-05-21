# React Progress Bar

A simple and responsive Progress Bar built with React.

## Features

- Interactive progress increase button
- Progress limited to 100%
- Smooth progress animation
- Simple and clean UI
- Beginner-friendly React project

---

## Preview

![Progress Bar Preview](./src/assets/Screenshot%202026-05-16%20130631.png)

---

## Installation

Clone the repository:

```bash
git clone https://github.com/RashidurRahmanShawon/Simple-ProgressBar-React.git

Go to the project folder:

```bash
cd react-progress-bar
```

Install dependencies:

```bash
npm install
```

Run the project:

```bash
npm run dev
```

---

## Project Structure

```bash
src/
│
├── App.jsx
├── ProgressBar.jsx
├── App.css
└── main.jsx
```

---

## Technologies Used

- React
- JavaScript
- CSS
- Vite

---

## How It Works

- Clicking the button increases the progress by 10%
- Progress stops increasing after reaching 100%
- Uses React `useState` for state management

---

## Example Code

```jsx
setProgressState(Math.min(progressState + 10, 100));
```

This ensures the progress never exceeds 100%.

---

## Author

Build with love by Rashidur Rahman Shawon(Zig Shaw)
