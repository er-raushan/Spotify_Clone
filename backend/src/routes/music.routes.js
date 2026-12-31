import express from 'express'
import * as musicController from '../controllers/music.controller.js'
import multer from 'multer';
import * as authMiddleware from '../middlewares/auth.middleware.js'



const router =express.Router();



const upload=multer({storage:multer.memoryStorage()})

router.post("/upload",authMiddleware.authArtist,upload.single("music"),musicController.createMusic);

router.post("/album",authMiddleware.authArtist,musicController.createAlbum)

router.get("/",authMiddleware.authUser,musicController.getAllMusics)

router.get("/albums",authMiddleware.authUser,musicController.getAllAlbums)

router.get("/albums/:albumId",authMiddleware.authUser,musicController.getAlbumsbyId);


export default router;