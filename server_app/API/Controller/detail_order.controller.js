const Detail_Order = require('../../Models/detail_order')
const Product = require('../../Models/product')

// Hiển thị chi tiết hóa đơn
// Phương thức GET
module.exports.detail = async (req, res) => {
    const id_order = req.params.id
    const details = await Detail_Order.findByOrderId(id_order)
    
    // Lấy thông tin product cho mỗi detail
    const detailsWithProduct = await Promise.all(details.map(async (detail) => {
        const product = await Product.findById(detail.id_product);
        return {
            ...detail,
            id_product: product
        };
    }));

    res.json(detailsWithProduct)
}

// Phuong Thuc Post
module.exports.post_detail_order = async (req, res) => {
    const detail_order = await Detail_Order.create(req.body)
    res.send("Thanh Cong")
}
