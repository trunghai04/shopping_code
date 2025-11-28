const Category = require('../../Models/category')

module.exports.index = async (req, res) => {
    const category = await Category.findAll()
    res.json(category)
}
