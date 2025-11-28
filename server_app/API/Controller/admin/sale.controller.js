const Sale = require('../../../Models/sale')

module.exports.index = async (req, res) => {
    let page = parseInt(req.query.page) || 1;
    const keyWordSearch = req.query.search;

    const perPage = parseInt(req.query.limit) || 8;
    const countResult = await Sale.count();
    const totalPage = Math.ceil(countResult / perPage);

    let start = (page - 1) * perPage;
    let end = page * perPage;

    const sale = await Sale.findWithProduct();

    if (!keyWordSearch) {
        res.json({
            sale: sale.slice(start, end),
            totalPage: totalPage
        })
    } else {
        var newData = sale.filter(value => {
            return value.id.toString().toUpperCase().indexOf(keyWordSearch.toUpperCase()) !== -1
        })

        res.json({
            sale: newData.slice(start, end),
            totalPage: totalPage
        })
    }
}

module.exports.create = async (req, res) => {
    const check = await Sale.findByProduct(req.body.id_product)

    let flag = false

    check.forEach(value => {
        if (value.status === true){
            flag = true
        } 
    })

    if (flag){
        res.send("Sản phẩm này đã có khuyến mãi")
    }else{
        const saleData = {
            id_product: req.body.id_product,
            promotion: req.body.promotion,
            description: req.body.description || req.body.describe,
            status: req.body.status !== undefined ? req.body.status : true,
            start: req.body.start,
            end: req.body.end
        }
        await Sale.create(saleData)
        res.send("Bạn đã thêm thành công")
    }
}

module.exports.detail = async (req, res) => {
    const id = req.params.id
    const sale = await Sale.findById(id)
    res.json(sale)
}

module.exports.update = async (req, res) => {
    const id = req.params.id
    const updateData = {
        promotion: req.body.promotion,
        description: req.body.description || req.body.describe,
        status: req.body.status,
        id_product: req.body.id_product,
        start: req.body.start,
        end: req.body.end
    }
    
    await Sale.update(id, updateData)
    res.json("Bạn đã cập nhật thành công")
}

module.exports.list = async (req, res) => {
    const sale = await Sale.findWithProduct({ status: true })
    res.json(sale)
}

module.exports.detailList = async (req, res) => {
    const id = req.params.id
    const sales = await Sale.findWithProduct({ id_product: id, status: true })
    const sale = sales[0] || null;

    if (sale){
        res.json({
            msg: "Thanh Cong",
            sale: sale
        })
    }else{
        res.json({
            msg: "That Bai"
        })
    }
}
