import UserRepository from '../repositories/User.repository.js';
import { userValidationSchema } from '../utils/Validator.Zod.js';

class UserController {
    constructor() {
        this.userRepository = new UserRepository();
    }

    async findUserbyId(req, res) {
        const validataionResult = userValidationSchema.safeParse(req.body);
        if(!validataionResult.success){
            const errorMessages = validataionResult.error.issues.map((err) => ({
                field: err.path.join("."),
                message: err.message,
            }));
            return res.bad_request("Validation failed", errorMessages);
        }

        try {
            const users = await this.userRepository.findById();
            return res.ok('Users retrieved successfully', users);
        } catch (error) {
            throw new Error("Something went wrong!");
        }
    }

   
}

export default UserController;
