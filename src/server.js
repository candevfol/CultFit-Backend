import { configDotenv } from "dotenv";
configDotenv();

import express from "express";
import responseMiddleware from "./middlewares/ResponseHandler.js";
import cookieParser from "cookie-parser";
import AuthenticationMiddleware  from "./middlewares/Authentication.js";
import UserRoute from "./routers/User.router.js";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(responseMiddleware);

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => res.ok(`Everyhting is working fine!`));
app.use("/user", UserRoute);
// Unauthenticated routes

app.use(AuthenticationMiddleware); 

// Authenticated routes

app.use((err, req, res,) => {
  res.server_error("Something went wrong", err.message);
});

app.listen(PORT, () => {
  console.log(`App is listning to port number: ${PORT}`);
});
