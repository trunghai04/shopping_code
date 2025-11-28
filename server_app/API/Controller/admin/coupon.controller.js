const Coupon = require('../../../Models/coupon');
const Order = require('../../../Models/order');

module.exports.index = async (req, res) => {
    let page = parseInt(req.query.page) || 1;
    const keyWordSearch = req.query.search;

    const perPage = parseInt(req.query.limit) || 8;
    const countResult = await Coupon.count();
    const totalPage = Math.ceil(countResult / perPage);

    let start = (page - 1) * perPage;
    let end = page * perPage;

    const coupon = await Coupon.findAll();

    if (!keyWordSearch) {
        res.json({
            coupons: coupon.slice(start, end),
            totalPage: totalPage
        })
    } else {
        var newData = coupon.filter(value => {
            return value.code && value.code.toUpperCase().indexOf(keyWordSearch.toUpperCase()) !== -1 ||
                value.promotion && value.promotion.toString().toUpperCase().indexOf(keyWordSearch.toUpperCase()) !== -1
        })

        res.json({
            coupons: newData.slice(start, end),
            totalPage: totalPage
        })
    }
}

module.exports.create = async (req, res) => {
    await Coupon.create(req.body)
    res.json({ msg: "Bạn đã thêm thành công"})
}

module.exports.update = async (req, res) => {
    const id = req.params.id
    const updateData = {
        code: req.body.code,
        count: req.body.count,
        promotion: req.body.promotion,
        description: req.body.description || req.body.describe
    }
    
    await Coupon.update(id, updateData)
    res.json({ msg: "Bạn đã cập nhật thành công"})
}

module.exports.delete = async (req, res) => {
    const id = req.params.id
    await Coupon.delete(id)
    res.json("Thanh Cong")
}

module.exports.detail = async (req, res) => {
    const id = req.params.id
    const coupon = await Coupon.findById(id)
    res.json(coupon)
}

module.exports.checking = async (req, res) => {
    const code = req.query.code
    const id_user = req.query.id_user

    const coupon = await Coupon.findByCode(code)

    if (!coupon){
        res.json({ msg: "Không tìm thấy" })
        return;
    }

    const orders = await Order.findByUser(id_user)
    const checkCoupon = orders.find(order => order.id_coupon == coupon.id)

    if (checkCoupon){
        res.json({ msg: "Bạn đã sử dụng mã này rồi"})
        return;
    }

    res.json({ msg: "Thành công", coupon: coupon })
}

module.exports.createCoupon = async (req, res) => {
    const id = req.params.id
    const coupon = await Coupon.findById(id)
    
    if (coupon) {
        await Coupon.decreaseCount(id)
        res.json("Thanh Cong")
    } else {
        res.json({ msg: "Không tìm thấy coupon" })
    }
}
