const express = require("express");
const consumptionController = require("../controllers/consumptionController");

const router = express.Router();

router.get("/", consumptionController.getConsumptions);
router.get("/:id", consumptionController.getConsumptionById);
router.post("/", consumptionController.createConsumption);
router.put("/:id", consumptionController.updateConsumption);
router.delete("/:id", consumptionController.deleteConsumption);

module.exports = router;
