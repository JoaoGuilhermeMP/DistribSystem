const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/tipoItemController");
const { validateTipoItem } = require("../middleware/validators");

router.get("/", ctrl.listar);
router.get("/:id", ctrl.buscarPorId);
router.post("/", validateTipoItem, ctrl.criar);
router.put("/:id", validateTipoItem, ctrl.atualizar);
router.delete("/:id", ctrl.remover);

module.exports = router;
