const mailer = require('../../mailer')
const crypto = require('crypto')

const Order = require('../../Models/order')
const Detail_Order = require('../../Models/detail_order')
const Note = require('../../Models/note')
const Product = require('../../Models/product')

// Đặt hàng
module.exports.post_order = async (req, res) => {
    const order = await Order.create(req.body)
    res.json(order)
}

module.exports.send_mail = async (req, res) => {
    const details = await Detail_Order.findByOrderId(req.body.id_order)
    
    // Lấy thông tin product cho mỗi detail
    const carts = await Promise.all(details.map(async (detail) => {
        const product = await Product.findById(detail.id_product);
        return {
            ...detail,
            id_product: product
        };
    }));

    //B3: Bắt đầu gửi Mail xác nhận đơn hàng
    const htmlHead = '<table style="width:50%">' +
        '<tr style="border: 1px solid black;"><th style="border: 1px solid black;">Tên Sản Phẩm</th><th style="border: 1px solid black;">Hình Ảnh</th><th style="border: 1px solid black;">Giá</th><th style="border: 1px solid black;">Số Lượng</th><th style="border: 1px solid black;">Size</th><th style="border: 1px solid black;">Thành Tiền</th>'

    let htmlContent = ""

    for (let i = 0; i < carts.length; i++) {
        const product = carts[i].id_product;
        if (product) {
            htmlContent += '<tr>' +
                '<td style="border: 1px solid black; font-size: 1.2rem; text-align: center;">' + product.name_product + '</td>' +
                '<td style="border: 1px solid black; font-size: 1.2rem; text-align: center;"><img src="' + product.image + '" width="80" height="80"></td>' +
                '<td style="border: 1px solid black; font-size: 1.2rem; text-align: center;">' + product.price_product + '$</td>' +
                '<td style="border: 1px solid black; font-size: 1.2rem; text-align: center;">' + carts[i].count + '</td>' +
                '<td style="border: 1px solid black; font-size: 1.2rem; text-align: center;">' + carts[i].size + '</td>' +
                '<td style="border: 1px solid black; font-size: 1.2rem; text-align: center;">' + (parseFloat(product.price_product) * parseInt(carts[i].count)) + '$</td>' +
                '<tr>'
        }
    }

    const htmlResult = '<h1>Xin Chào ' + req.body.fullname + '</h1>' + '<h3>Phone: ' + req.body.phone + '</h3>' + '<h3>Address:' + req.body.address + '</h3>' +
        htmlHead + htmlContent + '<h1>Phí Vận Chuyển: ' + req.body.price + '$</h1></br>' + '<h1>Tổng Thanh Toán: ' + req.body.total + '$</h1></br>' + '<p>Cảm ơn bạn!</p>'

    // Thực hiện gửi email (to, subject, htmlContent)
    await mailer.sendMail(req.body.email, 'Hóa Đơn Đặt Hàng', htmlResult)

    res.send("Gui Email Thanh Cong")
}

module.exports.get_order = async (req, res) => {
    const id_user = req.params.id
    const orders = await Order.findByUser(id_user)
    const ordersWithDetails = await Promise.all(orders.map(async (order) => {
        return await Order.findByIdWithDetails(order.id);
    }));
    res.json(ordersWithDetails)
}

module.exports.get_detail = async (req, res) => {
    const id_order = req.params.id
    const order = await Order.findByIdWithDetails(id_order)
    res.json(order)
}

module.exports.post_momo = async (req, res) => {
    const serectkey = "uLb683H8g9dWuiyipZbLHgO6zjSDlVm5"
    const accessKey = req.body.accessKey
    const amount = req.body.amount
    const extraData = req.body.extraData
    const errorCode = req.body.errorCode
    const localMessage = req.body.localMessage
    const message = req.body.message
    const orderId = req.body.orderId
    const orderInfo = req.body.orderInfo
    const orderType = req.body.orderType
    const partnerCode = req.body.partnerCode
    const payType = req.body.payType
    const requestId = req.body.requestId
    const responseTime = req.body.responseTime
    const transId = req.body.transId

    let param = `partnerCode=${partnerCode}&accessKey=${accessKey}&requestId=${requestId}&amount=${amount}&orderId=${orderId}&orderInfo=${orderInfo}&orderType=${orderType}&transId=${transId}&message=${message}&localMessage=${localMessage}&responseTime=${responseTime}&errorCode=${errorCode}&payType=${payType}&extraData=${extraData}`

    var signature = crypto.createHmac('sha256', serectkey)
        .update(param)
        .digest('hex');

    if (req.body.signature !== signature) {
        res.send("Thông tin request không hợp lệ")
        return;
    }
    if (errorCode == 0) {
        res.send("Thanh Cong")
    } else {
        res.send("Thanh toán thất bại")
    }
}
