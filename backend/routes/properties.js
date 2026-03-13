import { Router } from "express";
import path from "path";
import { randomUUID } from "crypto";
import { ensureArray, readJson, writeJson } from "../services/fileStorage.js";

const router = Router();
const dataPath = path.join(process.cwd(), "data", "properties.json");

router.get("/", async (_req, res, next) => {
  try {
    const data = ensureArray(await readJson(dataPath));
    res.json(data);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const payload = req.body || {};
    if (!payload.name || !payload.location) {
      return res.status(400).json({ message: "Name and location are required." });
    }

    const data = ensureArray(await readJson(dataPath));
    const property = {
      id: randomUUID(),
      name: payload.name,
      location: payload.location,
      pricePerNight: Number(payload.pricePerNight) || 0,
      maxGuests: Number(payload.maxGuests) || 1,
      bedrooms: Number(payload.bedrooms) || 0,
      bathrooms: Number(payload.bathrooms) || 0,
      amenities: ensureArray(payload.amenities),
      imageUrl: payload.imageUrl || "",
      description: payload.description || ""
    };

    data.push(property);
    await writeJson(dataPath, data);
    res.status(201).json(property);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const payload = req.body || {};
    const data = ensureArray(await readJson(dataPath));
    const index = data.findIndex((item) => item.id === id);

    if (index === -1) {
      return res.status(404).json({ message: "Property not found." });
    }

    const updated = {
      ...data[index],
      ...payload,
      id,
      amenities: payload.amenities ? ensureArray(payload.amenities) : data[index].amenities
    };

    data[index] = updated;
    await writeJson(dataPath, data);
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = ensureArray(await readJson(dataPath));
    const filtered = data.filter((item) => item.id !== id);

    if (filtered.length === data.length) {
      return res.status(404).json({ message: "Property not found." });
    }

    await writeJson(dataPath, filtered);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

export default router;
