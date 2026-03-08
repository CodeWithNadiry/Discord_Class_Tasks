import User from "../models/user.js";
export const register = async (req, res, next) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.status(400).send(`
      <h1>Email Already Exists</h1>
      <p>Please use another email.</p>
    `);
  }

  const user = await User.create({
    name,
    email,
    password,
  });

  res.send(`
    <h1>User Registered Successfully</h1>
    <p>Name: ${user.name}</p>
    <p>Email: ${user.email}</p>
  `);
};

export const login = async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  if (user.password !== password) {
    return res.status(400).json({ message: "wrong password" });
  }

  res.json({ message: "Login success", user });
};
