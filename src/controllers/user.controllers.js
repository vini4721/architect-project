import prisma from "../db/index.js";
import bcrypt from 'bcrypt'

// const registerUser = async (req, res) => {
//     try {
//         const { name, email, password } = req.body;

//         const hashedPassword = await bcrypt.hash(password, 10);

//         const user = await prisma.user.create({
//         data: {
//             name: name,
//             email: email,
//             password: hashedPassword,
//         },
//     });
//     res.send("user registered successfully");
    
//     } catch (error) {
//         return res.status(500).json({ error: error.message });
//     }
// };

// const loginUser = async (req,res) => {
//     try {
//         const {email, password} = req.body;

//         // Find user
//         const user = await prisma.user.findUnique({
//             where: {email}
//         })

//         if(!user) {
//             return res.status(404).json({ message: "user not found"});
//         }

//         const checkPassword = bcrypt.compare(password,user.password);

//         if(!checkPassword) {
//             return res.status(401).json({ message: "wrong password"});
//         }

//         return res.status(200).json({message: "Login Successful!"});

//     } catch (error) {
//         return res.status(500).json({ error: error.message });
//     }
// }

const test = async (req,res) => {
    debugger;
    try {
        const {email, password} = req.query;
        console.log(email);

        // Find user
        const user = await prisma.user.findMany({
            where: {email}
        })

        res.send(user)
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

// export { registerUser, loginUser, test};
export {test}