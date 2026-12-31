import jwt from "jsonwebtoken"

const generateToken =  (id)=> {
  let token =  jwt.sign({id},process.env.JWT_SECRECT,{expiresIn:"7d"});

  return token
}

export default generateToken;
