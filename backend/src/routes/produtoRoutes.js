const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/produtoController");
const { validateProduto } = require("../middleware/validators");

router.get("/resumo", ctrl.resumo);
router.get("/", ctrl.listar);
router.get("/:id", ctrl.buscarPorId);
router.post("/", validateProduto, ctrl.criar);
router.put("/:id", validateProduto, ctrl.atualizar);
router.delete("/:id", ctrl.remover);

module.exports = router;
