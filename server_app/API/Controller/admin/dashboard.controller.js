const Order = require('../../../Models/order');
const Product = require('../../../Models/product');
const User = require('../../../Models/user');
const Category = require('../../../Models/category');
const { query } = require('../../../database');

module.exports.getStats = async (req, res) => {
    try {
        // Tổng số đơn hàng
        const totalOrders = await Order.count();
        
        // Tổng số đơn hàng hoàn thành
        const completedOrders = await query(
            'SELECT COUNT(*) as count FROM `order` WHERE status = ?',
            ['4']
        );
        
        // Tổng doanh thu (từ đơn hàng hoàn thành)
        const revenueResult = await query(
            'SELECT SUM(total) as total FROM `order` WHERE status = ? AND pay = ?',
            ['4', true]
        );
        const totalRevenue = revenueResult[0]?.total || 0;
        
        // Tổng số sản phẩm
        const totalProducts = await Product.count();
        
        // Tổng số khách hàng
        const totalCustomers = await query(
            'SELECT COUNT(*) as count FROM user WHERE id_permission = ?',
            [2] // ID của permission "Khách hàng"
        );
        
        // Đơn hàng trong tháng này
        const currentMonth = new Date().getMonth() + 1;
        const currentYear = new Date().getFullYear();
        const monthOrders = await query(
            'SELECT COUNT(*) as count FROM `order` WHERE MONTH(created_at) = ? AND YEAR(created_at) = ?',
            [currentMonth, currentYear]
        );
        
        // Doanh thu tháng này
        const monthRevenue = await query(
            'SELECT SUM(total) as total FROM `order` WHERE status = ? AND pay = ? AND MONTH(created_at) = ? AND YEAR(created_at) = ?',
            ['4', true, currentMonth, currentYear]
        );
        
        // Đơn hàng hôm nay
        const todayOrders = await query(
            'SELECT COUNT(*) as count FROM `order` WHERE DATE(created_at) = CURDATE()'
        );
        
        // Doanh thu hôm nay
        const todayRevenue = await query(
            'SELECT SUM(total) as total FROM `order` WHERE status = ? AND pay = ? AND DATE(created_at) = CURDATE()',
            ['4', true]
        );
        
        // Top 5 sản phẩm bán chạy
        const topProducts = await query(`
            SELECT p.id, p.name_product, p.image, p.price_product,
                   SUM(do.count) as total_sold,
                   SUM(do.count * do.price_product) as total_revenue
            FROM detail_order do
            JOIN product p ON do.id_product = p.id
            JOIN \`order\` o ON do.id_order = o.id
            WHERE o.status = '4'
            GROUP BY p.id, p.name_product, p.image, p.price_product
            ORDER BY total_sold DESC
            LIMIT 5
        `);
        
        // Thống kê đơn hàng theo trạng thái
        const ordersByStatus = await query(`
            SELECT status, COUNT(*) as count
            FROM \`order\`
            GROUP BY status
        `);
        
        // Doanh thu theo tháng (6 tháng gần nhất)
        const revenueByMonth = await query(`
            SELECT 
                DATE_FORMAT(created_at, '%Y-%m') as month,
                SUM(total) as revenue,
                COUNT(*) as orders
            FROM \`order\`
            WHERE status = '4' AND pay = true
            AND created_at >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
            GROUP BY DATE_FORMAT(created_at, '%Y-%m')
            ORDER BY month DESC
        `);
        
        res.json({
            stats: {
                totalOrders: totalOrders || 0,
                completedOrders: completedOrders[0]?.count || 0,
                totalRevenue: parseFloat(totalRevenue) || 0,
                totalProducts: totalProducts || 0,
                totalCustomers: totalCustomers[0]?.count || 0,
                monthOrders: monthOrders[0]?.count || 0,
                monthRevenue: parseFloat(monthRevenue[0]?.total || 0),
                todayOrders: todayOrders[0]?.count || 0,
                todayRevenue: parseFloat(todayRevenue[0]?.total || 0)
            },
            topProducts: topProducts || [],
            ordersByStatus: ordersByStatus || [],
            revenueByMonth: revenueByMonth || []
        });
    } catch (error) {
        console.error('Dashboard stats error:', error);
        res.status(500).json({ msg: 'Lỗi khi lấy thống kê', error: error.message });
    }
};

