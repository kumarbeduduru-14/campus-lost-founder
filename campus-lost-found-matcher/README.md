# CampusFindIt — Campus Lost-and-Found Matcher

A colourful, mobile-friendly lost-and-found board for college students. Students can post lost or found items with a photo, category, keywords, location and contact details. The app searches the board for possible matches using simple keyword overlap.

## Features
- Post a lost or found item
- Optional photo upload (maximum 2 MB)
- Category, tags, location and description
- Search and filter the community board
- Basic keyword matching between lost and found posts
- Contact poster through an email link
- Responsive design for mobile and desktop
- Saves posts in browser `localStorage`

## Run in Visual Studio Code
1. Download and extract `campus-lost-found-matcher.zip`.
2. Open the extracted folder in Visual Studio Code.
3. Open `index.html` in a browser, or install the **Live Server** extension.
4. Right-click `index.html` and choose **Open with Live Server**.

No npm install or terminal command is required.

## Project folder
```text
campus-lost-found-matcher/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How matching works
The app compares words from the item name, tags, category and location. It looks for shared keywords between opposite post types (lost vs found). It is a basic demo matcher, not AI image recognition.

## Important demo limitations
- Data is stored only in the current browser on the current device. It is not shared between students or devices.
- Match notices are shown in the browser; there are no real email, SMS or push notifications.
- The contact button opens the visitor's email application using the contact field. For best results, enter an email address.
- This is a front-end prototype. A real campus-wide service needs a backend/database, user authentication, image storage and a notification service.
- Do not upload sensitive personal information or photos containing private details.

## GitHub submission
1. Create a new public GitHub repository, for example `campus-lost-found-matcher`.
2. Extract this ZIP.
3. Upload the four files inside the folder (not the ZIP itself) to the repository.
4. Commit the changes.
5. Copy the repository URL from your browser, for example `https://github.com/your-username/campus-lost-found-matcher`, and paste it into your submission form.

## Technologies
HTML5 · CSS3 · Vanilla JavaScript · Browser localStorage
