const express=require("express")
const app=express()
const  port=3000
const { readFileSync } = require("fs");
app.use(express.json());
const users = [
  { id: 1, name: "ali", age: 27, email: "user@email.com" },
];
// 1)
// app.post("/user", (req, res,next) => {
//   const { name, age, email } = req.body;

//   const emailExists = users.find(user => user.email === email);

//   if (emailExists) {
//     return res.json({ message: "Email already exists." });
//   }

//   const newUser = {
//     id: users.length + 1,
//     name,
//     age,
//     email,
//   };

//   users.push(newUser);

//   res.json({ message: "User added successfully." });
// }); 

// 2)

// app.patch("/user/:id", (req, res) => {
//   const { id } = req.params;
//   const { name, age, email } = req.body;

//   const user = users.find(user => user.id == id);

//   if (!user) {
//     return res.json({ message: "User ID not found." });
//   }

//   if (name) user.name = name;
//   if (age) user.age = age;
//   if (email) user.email = email;

//   res.json({ message: "User updated successfully." });
// });



// 3)
// app.delete("/user/:id", (req, res) => {
//   const { id } = req.params;

//   const userIndex = users.findIndex(user => user.id == id);

//   if (userIndex === -1) {
//     return res.json({ message: "User ID not found." });
//   }

//   // delete user
//   users.splice(userIndex, 1);

//   res.json({ message: "User deleted successfully." });
// });


// 4)

// app.get("/user/getByName",(req,res,next)=>{
//     const {name}=req.query
//       const user = users.find(user => user.name === name);
//         if (!user) {
//     return res.json({ message: "User name not found." })
//   }
//   res.json(user);
// })

// 5)
// app.get("/user", (req, res) => {
//   const users = JSON.parse(readFileSync("users.json"));
//   res.json(users);
// });

// 6)

// app.get("/user/filter", (req, res) => {
//   const { minAge } = req.query;
//   const users = JSON.parse(readFileSync("users.json"));

//   const filterUser = users.filter( user => user.age >= Number(minAge) );

//   if (filterUser.length === 0) {
//     return res.json({ message: "no user found" });
//   }

//   res.json(filteredUsers);
// });


// 7)

// app.get("/user/:id", (req, res) => {
//   const { id } = req.params;

//   const users = JSON.parse(readFileSync("users.json", "utf8"));

//   const user = users.find(user => user.id == id);

//   if (!user) {
//     return res.json({ message: "User not found." });
//   }

//   res.json(user);
// });


app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
