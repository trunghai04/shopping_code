const Category = require('../../../Models/category')
const Product = require('../../../Models/product')

module.exports.index = async (req, res) => {
    let page = parseInt(req.query.page) || 1;
    const keyWordSearch = req.query.search;

    const perPage = parseInt(req.query.limit) || 8;
    const countResult = await Category.count();
    const totalPage = Math.ceil(countResult / perPage);

    let start = (page - 1) * perPage;
    let end = page * perPage;

    const categories = await Category.findAll();

    if (!keyWordSearch) {
        res.json({
            categories: categories.slice(start, end),
            totalPage: totalPage
        })
    } else {
        var newData = categories.filter(value => {
            return value.category && value.category.toUpperCase().indexOf(keyWordSearch.toUpperCase()) !== -1 ||
                value.id.toString().toUpperCase().indexOf(keyWordSearch.toUpperCase()) !== -1
        })

        res.json({
            categories: newData.slice(start, end),
            totalPage: totalPage
        })
    }
}

module.exports.create = async (req, res) => {
    const categories = await Category.findAll();

    const categoryFilter = categories.filter((c) => {
        return c.category && c.category.toUpperCase() === req.query.name.toUpperCase().trim()
    });

    if (categoryFilter.length > 0) {
        res.json({ msg: 'Loại đã tồn tại' })
    } else {
        const name = req.query.name.toLowerCase().replace(/^.|\s\S/g, a => { return a.toUpperCase() })
        await Category.create({ category: name });
        res.json({ msg: "Bạn đã thêm thành công" })
    }
}

module.exports.delete = async (req, res) => {
    const id = req.query.id;
    await Category.delete(id);
    res.json({ msg: "Thanh Cong" })
}

module.exports.detailProduct = async (req, res) => {
    let page = parseInt(req.query.page) || 1;
    const keyWordSearch = req.query.search;

    const perPage = parseInt(req.query.limit) || 8;

    let start = (page - 1) * perPage;
    let end = page * perPage;

    const category = await Category.findByCategoryName(req.params.id);

    if (!category) {
        res.json({ products: [], totalPage: 0 });
        return;
    }

    let products = await Product.findByCategory(category.id);
    const productsWithCategory = await Promise.all(products.map(async (p) => {
        return await Product.findByIdWithCategory(p.id);
    }));

    const totalPage = Math.ceil(productsWithCategory.length / perPage);

    if (!keyWordSearch) {
        res.json({
            products: productsWithCategory.slice(start, end),
            totalPage: totalPage
        })
    } else {
        var newData = productsWithCategory.filter(value => {
            return value.name_product && value.name_product.toUpperCase().indexOf(keyWordSearch.toUpperCase()) !== -1 ||
                value.price_product && value.price_product.toString().toUpperCase().indexOf(keyWordSearch.toUpperCase()) !== -1 ||
                value.id.toString().toUpperCase().indexOf(keyWordSearch.toUpperCase()) !== -1
        })

        res.json({
            products: newData.slice(start, end),
            totalPage: totalPage
        })
    }
}

module.exports.update = async (req, res) => {
    const categories = await Category.findAll();

    const categoryFilter = categories.filter((c) => {
        return c.category && c.category.toUpperCase() === req.query.name.toUpperCase().trim() && c.id != req.query.id
    });

    if (categoryFilter.length > 0) {
        res.json({ msg: 'Loại đã tồn tại' })
    } else {
        const name = req.query.name.toLowerCase().replace(/^.|\s\S/g, a => { return a.toUpperCase() })
        await Category.update(req.query.id, { category: name });
        res.json({ msg: "Bạn đã update thành công" })
    }
}

module.exports.detail = async (req, res) => {
    const category = await Category.findById(req.params.id);
    res.json(category)
}
