const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 5000;

const items = [
  { id: 1, name: "MacBook Pro", category: "Laptop" },
  { id: 2, name: "iPhone 15", category: "Mobile" },
  { id: 3, name: "Samsung Galaxy S24", category: "Mobile" },
  { id: 4, name: "Dell XPS 13", category: "Laptop" },
  { id: 5, name: "Sony Headphones", category: "Accessories" },
];

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.get("/api/items", (req, res) => {
  const search = req.query.search?.toLowerCase() || "";

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(search)
  );

  res.json(filteredItems);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
