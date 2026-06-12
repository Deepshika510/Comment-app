# Comment & Reply App

A simple full-stack app where users can post comments and reply to them. Built using React (Vite), Node.js with Express, and MongoDB Atlas.

---

## What it does

- Users can type their name and a comment and post it
- Each comment has a Reply button that opens a reply form
- Replies show up under the comment they belong to
- Everything saves to MongoDB and loads back on refresh

---

## Tech Stack

- **Frontend** – React with Vite
- **Backend** – Node.js + Express
- **Database** – MongoDB Atlas

---

## Folder Structure

```
comment-app/
├── backend/
│   ├── models/
│   │   └── Comment.js       <- mongoose schema
│   ├── routes/
│   │   └── comments.js      <- GET and POST routes
│   ├── .env                 <- mongo URI and port
│   ├── package.json
│   └── server.js            <- entry point
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AddCommentForm.jsx
    │   │   ├── CommentCard.jsx
    │   │   ├── CommentsList.jsx
    │   │   └── ReplyBox.jsx
    │   ├── App.jsx
    │   ├── api.js
    │   ├── index.css
    │   └── main.jsx
    └── package.json
```

---

## MongoDB Setup

I used MongoDB Atlas (free tier).

1. Go to https://cloud.mongodb.com and create a free cluster
2. Create a database user with a username and password
3. Allow your IP address under Network Access
4. Click Connect → Drivers and copy the connection string
5. Paste it into `backend/.env` like this:

```
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxx.mongodb.net/commentdb?retryWrites=true&w=majority
PORT=5000
```

The `.env` file already has a working connection string set up.

---

## How to Run

### Step 1 – Start the backend

```bash
cd backend
npm install
node server.js
```

If it connects you'll see:
```
Connected to MongoDB
Server running on http://localhost:5000
```

### Step 2 – Start the frontend (open a new terminal)

```bash
cd frontend
npm install
npm run dev
```

Then open **http://localhost:5173** in your browser.

That's it.

---

## API

| Method | Route          | What it does             |
|--------|----------------|--------------------------|
| GET    | /api/comments  | Returns all comments     |
| POST   | /api/comments  | Creates a comment/reply  |

POST body example:

```json
{
  "username": "Deepanshu",
  "text": "hey this works!",
  "parentId": null
}
```

For replies, `parentId` is the `_id` of the parent comment. For top-level comments it's `null`.

The database collection is named `comments` and all records are stored flat.

---

## Screenshots
- Refer The Screenshots Folder .