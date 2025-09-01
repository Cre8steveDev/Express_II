import { Router } from "express";

import { badProductRequestResponse } from "../utilities/handleBadRequest.js";
import { writeFile, readFile } from "fs/promises";

// Create router instance
const router = Router();

// Create add product handler
router.post("/add", async (req, res) => {
  // Access request data from the body
  if (!req.body) {
    badProductRequestResponse(res);
    return;
  }

  const { name, price, condition, freeShipping } = req.body;
  // Check that all are valid
  if (!name || !price || !condition) {
    badProductRequestResponse(res);
    return;
  }

  // Read current data in file
  let PREVIOUS_DATA = [];

  try {
    const data = await readFile("data/product.json", "utf-8");
    PREVIOUS_DATA = JSON.parse(data);
  } catch (err) {
    console.log("Error reading file");
    res.status(500).json({ message: "Internal Server Error.", error: true });
  }

  // Create an object from the data that was gotten
  const NEW_PRODUCT = {
    name,
    price,
    condition,
    freeShipping,
    id: Math.floor(Math.random() * 10000),
  };

  // Add new product in previou data array
  PREVIOUS_DATA.push(NEW_PRODUCT);

  // Write data to file
  await writeFile("data/product.json", JSON.stringify(PREVIOUS_DATA, null, 4));

  res.status(201).json({ message: "Product added!" });
});

// Get all products handler
router.get("/all", async (req, res) => {
  try {
    const data = await readFile("data/product.json", "utf-8");
    const PREVIOUS_DATA = JSON.parse(data);

    res.status(200).json({ success: true, data: PREVIOUS_DATA });
  } catch (err) {
    console.log("Error reading file");
    res.status(500).json({ message: "Internal Server Error.", error: true });
  }
});

// Get specific product by its id
router.post("/:id", (req, res) => {
  const productId = req.params.id;
  res.status(201).json({ message: "Product added!" });
});

const demoProduct = {
  name: "Lenovo ThinkPad",
  price: 5860,
  condition: "New",
  freeShipping: true,
};

export default router;
