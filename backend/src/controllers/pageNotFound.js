

function pageNotFound(req,res){

    return res.status(404).json({
        message:"Page not Found"
    })
}

export default pageNotFound;