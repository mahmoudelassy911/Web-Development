
const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Log every request, e.g. "GET /posts"
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.set("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

const posts = [];
const comments = [];

let nextPostId = 1;
let nextCommentId = 1;

function findPost(id) {
  return posts.find((post) => post.id === Number(id));
}

function getPostName(body) {
  return body.name ?? body.title;
}

app.get("/", (req, res) => {
  res.send("Mini-Twitter API is running. Try GET /posts");
});

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.get("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: `Post ${req.params.id} not found` });
  }
  res.json(post);
});

// Upload (create) a post
// Body
app.post("/posts", (req, res) => {
  const body = req.body || {};
  const name = getPostName(body);
  const content = body.content;

  if (!name || !content) {
    return res.status(400).json({ error: "name and content are required" });
  }

  const post = {
    id: nextPostId++,
    name: name,
    content: content,
  };
  posts.push(post);
  console.log(`Added post: ${JSON.stringify(post)}`);

  res.status(201).json(post);
});

// Edit a post
// Body: { "name": "...", "content": "..." } (send one or both)
app.put("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: `Post ${req.params.id} not found` });
  }

  const body = req.body || {};
  const name = getPostName(body);
  const content = body.content;

  if (!name && !content) {
    return res.status(400).json({ error: "send name and/or content to update" });
  }

  if (name) post.name = name;
  if (content) post.content = content;
  console.log(`Updated post: ${JSON.stringify(post)}`);

  res.json(post);
});

// Delete a post (and its comments)
app.delete("/posts/:id", (req, res) => {
  const index = posts.findIndex((post) => post.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: `Post ${req.params.id} not found` });
  }

  const deleted = posts.splice(index, 1)[0];

  // Remove this post's comments too
  for (let i = comments.length - 1; i >= 0; i--) {
    if (comments[i].postId === deleted.id) {
      comments.splice(i, 1);
    }
  }
  console.log(`Deleted post: ${JSON.stringify(deleted)}`);

  res.status(204).end();
});

// Read the comments of a post
app.get("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: `Post ${req.params.id} not found` });
  }

  const postComments = comments.filter((c) => c.postId === post.id);
  res.json(postComments);
});

// Add a comment to a post
// Body: { "comment": "..." }
app.post("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: `Post ${req.params.id} not found` });
  }

  const body = req.body || {};
  if (!body.comment) {
    return res.status(400).json({ error: "comment is required" });
  }

  const newComment = {
    id: nextCommentId++,
    postId: post.id,
    comment: body.comment,
  };
  comments.push(newComment);
  console.log(`Added comment: ${JSON.stringify(newComment)}`);

  res.status(201).json(newComment);
});

// Any other URL
app.use((req, res) => {
  res.status(404).json({ error: `Cannot ${req.method} ${req.url}` });
});

// Error handler: bad JSON in the request body
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Request body is not valid JSON" });
  }
  next(err);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
