const express = require("express");
const {
  getFile,
  postFile,
  getSingleFile,
  putFile,
  deleteFile,
} = require("../Controllers/fileController");
const checkAuth = require("../MiddleWares/authMiddleWare");
const checkRole = require("../MiddleWares/roleMiddleware");
const upload = require("../MiddleWares/multerMiddleware");

const router = express.Router();

router.get("/files", checkAuth, checkRole("admin"), getFile);

router.post(
  "/files",
  checkAuth,
  checkRole("user"),
  upload.single("file"),
  postFile,
);
router.get("/files/:id", checkAuth, checkRole("user"), getSingleFile);
router.put(
  "/files/:id",
  checkAuth,
  checkRole("user"),
  upload.single("file"),
  putFile,
);
router.delete("/files/:id", checkAuth, checkRole("user"), deleteFile);

module.exports = router;
