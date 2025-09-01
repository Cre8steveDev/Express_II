import { Router } from "express";

const router = Router();

router.get("/register", (req, res) => {
  res.send("Hello from the user router.");
});

// Export router
export default router;
