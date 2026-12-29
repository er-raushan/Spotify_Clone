import jwt, { decode } from "jsonwebtoken";

export async function authArtist(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(404).json({
      message: "Page not Found",
    });
  }

  try {

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    if (decoded.role !== "artist") {
      return res.status(403).json({ message: "you dont have access" });
    }

    req.user=decoded;

    next();



  } catch (err) {
    console.log("error", err);
    return res.status(401).json({ message: "Unauthorized" });
  }
}

export async function authUser(req,res,next) {

  const token=req.cookies.token;
  if(!token){
    return res.status(401).json({message:"unauthorized"})
  }
  try{

    const decoded=jwt.verify(token,process.env.JWT_SECRET);
    
    if(decoded.role !=="user"){
      return res.status(403).json({message:"you dont have access"})
    }

    req.user=decoded;

    next()

  }
  catch(err){
    console.log(err);
    return res.status(401).json({
      message:"Unauthorized"
    })
  }


  
}
