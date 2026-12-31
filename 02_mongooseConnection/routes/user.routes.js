import express, { Router } from "express";
import { home } from "../controllers/user.controllers.js";
import { readController } from "../controllers/read.controllers.js";
import { readWithID } from "../controllers/readWithId.controllers.js";
import { createUser } from "../controllers/createUser.conrollers.js";
import { updateUserWithID } from "../controllers/updateUserWithID.js";
import { updateUser } from "../controllers/updateUser.controllers.js";
import { deleteUser } from "../controllers/deleteUser.controllers.js";

const userRounter = Router();

userRounter.get("/", home);
// read ke liye route he 
userRounter.get("/read/:username", readController);

userRounter.get("/read", readWithID);
// user create he route he 
userRounter.post("/create", createUser);

// user update ke liye he route he 
userRounter.put("/update/:id", updateUserWithID);

userRounter.put("/update", updateUser);

// ye user delete ke liye route he 
userRounter.delete("/delete/", deleteUser);

export default userRounter;
