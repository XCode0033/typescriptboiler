"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controller_1 = require("../controllers/controller");
const router = (0, express_1.Router)();
router.get("/", controller_1.getAllDreams);
router.get("/:id", controller_1.getDreamById);
router.get("/:id/edit", controller_1.getEditPage);
router.post("/", controller_1.createDream);
router.put("/:id", controller_1.updateDream);
router.patch("/:id", controller_1.patchDream);
router.delete("/:id", controller_1.deleteDream);
exports.default = router;
//# sourceMappingURL=router.js.map