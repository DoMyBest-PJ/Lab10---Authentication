import express, { Request, Response } from "express";
import session from "express-session";
import path from "path";
import { seedUsers,  addTodo, deleteTodo } from "./data/seed";
import { requireLogin } from "./middleware/requireLogin";
import { error } from "console";
import { login, logout } from "./controllers/authController";
import {getTodosPage, addItem, deleteItem, } from "./controllers/todoController";

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(process.cwd(), "public")));

app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));

/**  Step 2: Configure session middleware (MemoryStore) */
// Session middleware (MemoryStore by default) — for learning/demo only
app.use(
  session({
    secret: "replace-with-a-strong-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 1000,
    },
  }),
);

// home page
app.get("/", (req: Request, res: Response) => {
  res.render("index", { error });
});

/**  Step 3: Implement login with seed users */
app.post("/login", login);

/**  Step 5: Implement ToDo CRUD with seed data */
// ToDo list page (protected)
app.get("/todos", requireLogin, getTodosPage);

// Add item (protected)
app.post("/add", requireLogin, addItem);

// Delete item (protected)
app.post("/delete", requireLogin, deleteItem);

/** Step 6: Logout */
app.post("/logout", requireLogin, logout);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
