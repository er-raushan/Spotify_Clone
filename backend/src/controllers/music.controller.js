import musicModel from "../models/music.model.js";
import jwt from "jsonwebtoken";
import uploadFile from "../services/storage.service.js";
import albumModel from "../models/album.model.js";


export async function createAlbum(req, res) {

  
    const {title,music}=req.body;
    const album=await albumModel.create({
      title,
      artist:req.user.id,
      musics:music

    })

    return res.status(201).json({
      message:"Album created successfully",
      album:{
        id:album._id,
        title:album.title,
        artist:album.artist,
        musics:album.musics
      }
    })

}

export async function createMusic(req, res) {


    const { title } = req.body;
    const file = req.file;
    const result = await uploadFile(file.buffer.toString("base64"));

    const music = await musicModel.create({
      uri: result.url,
      title,
      artist: req.user.id,
    });

    return res.status(201).json({
      message: "Music created successfull",
      music: music
        // id: music._id,
        // uri: music.uri,
        // title: music.title,
        // artist: music.artist,
      ,
    });



}


export async function getAllMusics(req,res){
  const musics=await musicModel.find().skip(1).limit(3).populate("artist");

  return res.status(200).json({
    message:"Musics fetched succesfull",
    musics:musics,
  })



}

export async function getAllAlbums(req,res){

  const albums=await albumModel.find().select("title artist").populate("artist", "username email")
  

  return res.status(200).json({
    message:"All album fetch successfull",
    albums
  })


}

export async function getAlbumsbyId(req,res)
{
    const albumId=req.params.albumId;

    const album=await albumModel.findById(albumId).populate("artist","username email")

    return res.status(200).json({
      message:"all song fetched successfully",
      album :album,
    })
}