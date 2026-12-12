const success=(res,data=null,message='Success',status=200,metadata)=>{
    res.status(status).json({
        succes:true,
        message,
        data,
        ...(metadata && {metadata}),
    })
}
module.exports={success}