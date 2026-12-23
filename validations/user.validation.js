const validateSignup = (data)=>{
    const {name,email,password,role} = data
if (!name,!email,!password,!role){
    return "All fields are required"
}
if(!["user",'admin'].includes(role)){
    return "Role must be defined"
}
return null
}
module.exports = validateSignup