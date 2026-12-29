import express from 'express'
import * as musicController from '../controllers/music.controller.js'
import multer from 'multer';
import * as authMiddleware from '../middlewares/auth.middleware.js'

const router =express.Router();



const upload=multer({storage:multer.memoryStorage()})

router.post("/upload",authMiddleware.authArtist,upload.single("music"),musicController.createMusic)

router.post("/album",authMiddleware.authArtist,musicController.createAlbum)

router.get("/getAllMusics",musicController.getAllMusics)

export default router;