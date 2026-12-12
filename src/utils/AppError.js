class AppError extends Error{
    constructor(status,message,details=NULL){
        super(message);
        this.status=status;
        this.details=details;
    }
}

module.exports=AppError