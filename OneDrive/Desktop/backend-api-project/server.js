const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = [
  {
    id: 1,
    name: "Shagun",
    email: "shagun@example.com"
  }
];

// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "Backend API is Running Successfully"
  });
});

// Get All Users
app.get("/api/users", (req, res) => {
  res.status(200).json(users);
});

// Get User By ID
app.get("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User Not Found"
    });
  }

  res.json(user);
});

// Add New User
app.post("/api/users", (req, res) => {

  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: "Name and Email are Required"
    });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email
  };

  users.push(newUser);

  res.status(201).json({
    message: "User Added Successfully",
    user: newUser
  });
});

// Update User
app.put("/api/users/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User Not Found"
    });
  }

  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;

  res.json({
    message: "User Updated Successfully",
    user
  });
});

// Delete User
app.delete("/api/users/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "User Not Found"
    });
  }

  users.splice(index, 1);

  res.json({
    message: "User Deleted Successfully"
  });
});

const PORT = 3000;

app.use(express.json());

app.post("/user", (req, res) => {

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and Email are required"
        });
    }

    res.json({
        message: "User Added Successfully",
        user: {
            name,
            email
        }
    });
});

app.delete("/user/:id", (req, res) => {

    const id = req.params.id;

    res.json({
        message: `User ${id} Deleted Successfully`
    });

});



app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});