const Product = require('../../../Models/product')

module.exports.index = async (req, res) => {
    let page = parseInt(req.query.page) || 1;
    const keyWordSearch = req.query.search;

    const perPage = parseInt(req.query.limit) || 8;
    const countResult = await Product.count();
    const totalPage = Math.ceil(countResult / perPage);

    let start = (page - 1) * perPage;
    let end = page * perPage;

    const products = await Product.findAll();
    const productsWithCategory = await Promise.all(products.map(async (p) => {
        const withCat = await Product.findByIdWithCategory(p.id);
        return withCat || p;
    }));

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

module.exports.create = async (req, res) => {
    const products = await Product.findAll();

    const productFilter = products.filter((c) => {
        return c.name_product && c.name_product.toUpperCase() === req.body.name.toUpperCase().trim()
    });

    if (productFilter.length > 0) {
        res.json({ msg: 'Sản phẩm đã tồn tại' })
    } else {
        const name = req.body.name.toLowerCase().replace(/^.|\s\S/g, a => { return a.toUpperCase() })
        
        const newProductData = {
            name_product: name,
            price_product: req.body.price,
            id_category: req.body.category,
            description: req.body.description,
            gender: req.body.gender,
            image: 'http://localhost:8000/img/nophoto.jpg'
        }

        if (req.files) {
            var fileImage = req.files.file;
            var fileName = fileImage.name
            var fileProduct = "/img/" + fileName
            newProductData.image = "http://localhost:8000" + fileProduct
            fileImage.mv('./public/img/' + fileName)
        }

        await Product.create(newProductData);
        res.json({ msg: "Bạn đã thêm thành công" })
    }
}

module.exports.delete = async (req, res) => {
    const id = req.query.id;
    await Product.delete(id);
    res.json({ msg: "Thanh Cong" })
}

module.exports.details = async (req, res) => {
    const product = await Product.findByIdWithCategory(req.params.id);
    if (!product) {
        return res.status(404).json({ msg: 'Sản phẩm không tồn tại' });
    }
    res.json(product)
}

module.exports.update = async (req, res) => {
    const products = await Product.findAll();

    const productFilter = products.filter((c) => {
        return c.name_product && c.name_product.toUpperCase() === req.body.name.toUpperCase().trim() && c.id != req.body.id
    });

    if (productFilter.length > 0) {
        res.json({ msg: 'Sản phẩm đã tồn tại' })
    } else {
        const name = req.body.name.toLowerCase().replace(/^.|\s\S/g, a => { return a.toUpperCase() })

        const updateData = {
            name_product: name,
            price_product: req.body.price,
            id_category: req.body.category,
            description: req.body.description,
            gender: req.body.gender
        }

        if (req.files) {
            var fileImage = req.files.file;
            var fileName = fileImage.name
            var fileProduct = "/img/" + fileName
            updateData.image = "http://localhost:8000" + fileProduct
            fileImage.mv('./public/img/' + fileName)
        }

        await Product.update(req.body.id, updateData);
        res.json({ msg: "Bạn đã update thành công" })
    }
}
