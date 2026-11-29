module.exports=class UserDto{
    email
    isActive
    id
    constructor(model){
        this.email=model.email
        this.isActive=model.isActive
        this.id=model._id
    }


}