const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/tipoFuncionarioController");
const { validateTipoFuncionario } = require("../middleware/validators");

router.get("/", ctrl.listar);
router.get("/:id", ctrl.buscarPorId);
router.post("/", validateTipoFuncionario, ctrl.criar);
router.put("/:id", validateTipoFuncionario, ctrl.atualizar);
router.delete("/:id", ctrl.remover);

module.exports = router;
