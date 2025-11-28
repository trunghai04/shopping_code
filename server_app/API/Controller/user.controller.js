const Users = require('../../Models/user')
const bcrypt = require('bcrypt')

module.exports.index = async (req, res) => {
    const user = await Users.findAll()
    res.json(user)
}

module.exports.user = async (req, res) => {
    try {
        const id = req.params.id
        console.log('Getting user with ID:', id)
        
        // Thử tìm bằng ID (MySQL integer)
        let user = await Users.findById(id)
        
        // Nếu không tìm thấy, có thể là MongoDB ObjectId cũ, thử tìm bằng username hoặc email
        if (!user && id.length > 10) {
            // Có thể là ObjectId cũ, thử tìm bằng username
            user = await Users.findByUsername(id)
        }
        
        if (!user) {
            console.log('User not found with ID:', id)
            return res.status(404).json({ error: "Không tìm thấy user" })
        }
        
        console.log('Found user:', user.username, user.email)
        res.json(user)
    } catch (error) {
        console.error('Error getting user:', error)
        res.status(500).json({ error: "Lỗi server khi lấy thông tin user" })
    }
}

module.exports.detail = async (req, res) => {
    try {
        const username = req.query.username
        const password = req.query.password

        const user = await Users.findByUsernameOrEmail(username)

        if (!user) {
            return res.send("Khong Tìm Thấy User")
        }
        
        // So sánh password đã hash với bcrypt
        const auth = await bcrypt.compare(password, user.password)
        
        if (auth) {
            // Trả về user với id (MySQL) thay vì _id (MongoDB)
            res.json({
                id: user.id,
                _id: user.id, // Giữ _id để tương thích với code cũ
                username: user.username,
                email: user.email,
                fullname: user.fullname,
                gender: user.gender,
                phone: user.phone,
                id_permission: user.id_permission
            })
        } else {
            res.send("Sai Mat Khau")
        }
    } catch (error) {
        console.error('Error in detail login:', error)
        res.status(500).send("Lỗi server")
    }
}

module.exports.post_user = async (req, res) => {
    const user = await Users.findByUsername(req.body.username)

    if (user) {
        res.send("User Da Ton Tai")
    } else {
        await Users.create(req.body)
        res.send("Thanh Cong")
    }
}

module.exports.update_user = async (req, res) => {
    const updateData = {
        fullname: req.body.fullname,
        username: req.body.username,
        password: req.body.password,
        id_permission: req.body.id_permission,
        gender: req.body.gender,
        email: req.body.email,
        phone: req.body.phone
    }
    
    await Users.update(req.body.id || req.body._id, updateData)
    res.json("Thanh Cong")
}
