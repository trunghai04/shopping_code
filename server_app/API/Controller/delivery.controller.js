const Delivery = require('../../Models/delivery')

module.exports.post_delivery = async (req, res) => {
    const deliveryData = {
        id_delivery: req.body.id_delivery,
        from_location: req.body.from || req.body.from_location,
        to_location: req.body.to || req.body.to_location,
        distance: req.body.distance,
        duration: req.body.duration,
        price: req.body.price
    }
    
    const delivery = await Delivery.create(deliveryData)
    res.json(delivery)
}

module.exports.get_delivery = async (req, res) => {
    const id = req.params.id
    const delivery = await Delivery.findByDeliveryId(id)
    res.json(delivery)
}
