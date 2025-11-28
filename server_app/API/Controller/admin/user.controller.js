const User = require('../../../Models/user')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

module.exports.index = async (req, res) => {
    let page = parseInt(req.query.page) || 1;
    const keyWordSearch = req.query.search;

    const perPage = parseInt(req.query.limit) || 8;
    const countResult = await User.count();
    const totalPage = Math.ceil(countResult / perPage);

    let start = (page - 1) * perPage;
    let end = page * perPage;
    let users;
    
    if (req.query.permission) {
        users = await User.findAllWithPermission({ id_permission: req.query.permission })
    } else {
        users = await User.findAllWithPermission()
    }

    if (!keyWordSearch) {
        res.json({
            users: users.slice(start, end),
            totalPage: totalPage
        })
    } else {
        var newData = users.filter(value => {
            return value.fullname && value.fullname.toUpperCase().indexOf(keyWordSearch.toUpperCase()) !== -1 ||
                value.id.toString().toUpperCase().indexOf(keyWordSearch.toUpperCase()) !== -1
        })

        res.json({
            users: newData.slice(start, end),
            totalPage: totalPage
        })
    }
}

module.exports.create = async (req, res) => {
    const users = await User.findAll();

    const userFilter = users.filter((c) => {
        return c.email === req.query.email.trim() || c.username === req.query.username.trim()
    });

    if (userFilter.length > 0) {
        res.json({ msg: 'Email hoặc username đã tồn tại' })
    } else {
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(req.query.password, salt);
        const name = req.query.name.toLowerCase().replace(/^.|\s\S/g, a => { return a.toUpperCase() })
        
        const newUser = {
            fullname: name,
            username: req.query.username,
            password: hashedPassword,
            id_permission: req.query.permission || null,
            email: req.query.email
        }

        await User.create(newUser);
        res.json({ msg: "Bạn đã thêm thành công" })
    }
}

module.exports.delete = async (req, res) => {
    const id = req.query.id;
    await User.delete(id);
    res.json({ msg: "Thanh Cong" })
}

module.exports.details = async (req, res) => {
    const user = await User.findById(req.params.id);
    res.json(user)
}

module.exports.update = async (req, res) => {
    const user = await User.findById(req.query.id);
    
    if (req.query.email && req.query.email !== user.email) {
        req.query.email = user.email
    }
    if (req.query.username && req.query.username !== user.username) {
        req.query.username = user.username
    }
    
    let password = user.password;
    if (req.query.password) {
        const salt = await bcrypt.genSalt();
        password = await bcrypt.hash(req.query.password, salt);
    }

    const name = req.query.name.toLowerCase().replace(/^.|\s\S/g, a => { return a.toUpperCase() })
    
    const updateData = {
        fullname: name,
        password: password,
        id_permission: req.query.permission
    }
    
    await User.update(req.query.id, updateData);
    res.json({ msg: "Bạn đã update thành công" })
}

module.exports.login = async (req, res) => {
    try {
        const email = req.body.email
        const password = req.body.password

        console.log('Admin login attempt:', email);

        const user = await User.findByUsernameOrEmail(email)
        
        if (!user) {
            console.log('User not found:', email);
            return res.json({ msg: "Không Tìm Thấy User" })
        }
        
        console.log('User found:', user.username, 'ID:', user.id);
        console.log('Password hash length:', user.password ? user.password.length : 0);
        
        const userWithPermission = await User.findByIdWithPermission(user.id)
        
        if (!userWithPermission) {
            console.log('User permission not found');
            return res.json({ msg: "Không tìm thấy quyền của user" })
        }
        
        console.log('User permission:', userWithPermission.id_permission?.permission);
        
        // Kiểm tra xem password đã hash chưa (bcrypt hash có độ dài ~60)
        let auth = false;
        if (user.password && user.password.length >= 50) {
            // Password đã hash, dùng bcrypt.compare
            auth = await bcrypt.compare(password, user.password)
        } else {
            // Password chưa hash, so sánh trực tiếp (tạm thời để tương thích)
            console.warn('⚠️  Password chưa được hash! Nên hash lại password cho user này.');
            auth = (user.password === password)
        }
        
        if (auth) {
            var token = jwt.sign(user.id.toString(), 'gfdgfd');
            console.log('✅ Login successful for:', user.username);
            res.json({ msg: "Đăng nhập thành công", user: userWithPermission, jwt: token })
        } else {
            console.log('❌ Wrong password for:', user.username);
            res.json({ msg: "Sai mật khẩu" })
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ msg: "Lỗi server khi đăng nhập" })
    }
}
