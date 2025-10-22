import express from 'express';
import UserController from '../controllers/User.controller.js';

export const UserRoute = express.Router()
const userController = new UserController()

UserRoute.get('/', (req, res) => userController.findUserbyId(req, res) )


export default UserRoute;
