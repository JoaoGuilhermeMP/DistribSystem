const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/funcionarioController");
const { validateFuncionario } = require("../middleware/validators");

router.get("/", ctrl.listar);
router.get("/:id", ctrl.buscarPorId);
router.post("/", validateFuncionario, ctrl.criar);
router.put("/:id", validateFuncionario, ctrl.atualizar);
router.delete("/:id", ctrl.remover);

module.exports = router;
