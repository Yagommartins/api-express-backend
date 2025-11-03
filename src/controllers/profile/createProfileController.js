import { create } from '../../models/profileModel.js'
import bcrypt from 'bcryptjs'

export const createProfileController = async (req, res) => {
    const profile = req.body

    profile.pass = await bcrypt.hash(profile.pass, 10)

    
    const result = await create(profile)
    res.json({
        menssage: 'Usuário Criados com sucesso!',
        profile: result
    })
}