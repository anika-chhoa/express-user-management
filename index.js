const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Hello from users world");
});
const users = [
  { id: 1, name: "Anika", email: "anika@gmail.com" },
  { id: 2, name: "Mridu", email: "mridu@gmail.com" },
  { id: 3, name: "Deya", email: "deya@gmail.com" },
];
app.get("/users", (req, res) => {
  res.send(users);
});
app.post("/users", (req, res) => {
  console.log("data in the req",req.body);
  const newUser=req.body;
  newUser.id=users.length+1;
  users.push(newUser)
  res.send({ success: true, data:newUser, message: "post method is working" });
});
app.get("/about", (req, res) => {
  res.send("About us are here");
});
app.get("/products", (req, res) => {
  res.send("Products are here");
});
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
