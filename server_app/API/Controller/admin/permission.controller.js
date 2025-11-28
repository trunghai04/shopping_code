const Permission = require('../../../Models/permission')

module.exports.index = async (req, res) => {
    let page = parseInt(req.query.page) || 1;
    const keyWordSearch = req.query.search;

    const perPage = parseInt(req.query.limit) || 8;
    const countResult = await Permission.count();
    const totalPage = Math.ceil(countResult / perPage);

    let start = (page - 1) * perPage;
    let end = page * perPage;

    const permission = await Permission.findAll();

    if (!keyWordSearch) {
        res.json({
            permission: permission.slice(start, end),
            totalPage: totalPage
        })
    } else {
        var newData = permission.filter(value => {
            return value.permission && value.permission.toUpperCase().indexOf(keyWordSearch.toUpperCase()) !== -1 ||
                value.id.toString().toUpperCase().indexOf(keyWordSearch.toUpperCase()) !== -1
        })

        res.json({
            permission: newData.slice(start, end),
            totalPage: totalPage
        })
    }
}

module.exports.all = async (req, res) => {
    const permission = await Permission.findAll()
    res.json(permission)
}

module.exports.create = async (req, res) => {
    const permissions = await Permission.findAll();

    const permissionFilter = permissions.filter((c) => {
        return c.permission && c.permission.toUpperCase() === req.query.name.toUpperCase().trim()
    });

    if (permissionFilter.length > 0) {
        res.json({ msg: 'Quyền đã tồn tại' })
    } else {
        const name = req.query.name.toLowerCase().replace(/^.|\s\S/g, a => { return a.toUpperCase() })
        await Permission.create({ permission: name });
        res.json({ msg: "Bạn đã thêm thành công" })
    }
}

module.exports.delete = async (req, res) => {
    const id = req.query.id;
    await Permission.delete(id);
    res.json({ msg: "Thanh Cong" })
}

module.exports.details = async (req, res) => {
    const permission = await Permission.findById(req.params.id);
    res.json(permission)
}

module.exports.update = async (req, res) => {
    const permissions = await Permission.findAll();

    const permissionFilter = permissions.filter((c) => {
        return c.permission && c.permission.toUpperCase() === req.query.name.toUpperCase().trim() && c.id != req.query.id
    });

    if (permissionFilter.length > 0) {
        res.json({ msg: 'Quyền đã tồn tại' })
    } else {
        const name = req.query.name.toLowerCase().replace(/^.|\s\S/g, a => { return a.toUpperCase() })
        await Permission.update(req.query.id, { permission: name });
        res.json({ msg: "Bạn đã update thành công" })
    }
}
