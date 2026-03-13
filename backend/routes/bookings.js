import { Router } from "express";
import path from "path";
import { randomUUID } from "crypto";
import { ensureArray, readJson, writeJson } from "../services/fileStorage.js";

const router = Router();
const dataPath = path.join(process.cwd(), "data", "bookings.json");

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
    if (!payload.guestName || !payload.email || !payload.propertyId) {
      return res
        .status(400)
        .json({ message: "Guest name, email, and property are required." });
    }

    const data = ensureArray(await readJson(dataPath));
    const booking = {
      id: randomUUID(),
      guestName: payload.guestName,
      email: payload.email,
      propertyId: payload.propertyId,
      checkIn: payload.checkIn || "",
      checkOut: payload.checkOut || "",
      status: payload.status || "Pending"
    };

    data.push(booking);
    await writeJson(dataPath, data);
    res.status(201).json(booking);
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
      return res.status(404).json({ message: "Booking not found." });
    }

    const updated = {
      ...data[index],
      ...payload,
      id,
      status: payload.status || data[index].status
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
      return res.status(404).json({ message: "Booking not found." });
    }

    await writeJson(dataPath, filtered);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

export default router;
