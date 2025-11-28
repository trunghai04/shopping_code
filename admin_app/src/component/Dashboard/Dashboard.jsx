import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import dashboardAPI from '../Api/dashboardAPI';

function Dashboard() {
    const [stats, setStats] = useState(null);
    const [topProducts, setTopProducts] = useState([]);
    const [ordersByStatus, setOrdersByStatus] = useState([]);
    const [revenueByMonth, setRevenueByMonth] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await dashboardAPI.getStats();
                setStats(response.stats);
                setTopProducts(response.topProducts || []);
                setOrdersByStatus(response.ordersByStatus || []);
                setRevenueByMonth(response.revenueByMonth || []);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(amount);
    };

    const getStatusLabel = (status) => {
        const statusMap = {
            '1': 'Đang xử lý',
            '2': 'Đã xác nhận',
            '3': 'Đang giao',
            '4': 'Hoàn thành',
            '5': 'Đã hủy'
        };
        return statusMap[status] || status;
    };

    if (loading) {
        return (
            <div className="page-wrapper">
                <div className="container-fluid">
                    <div className="text-center p-5">
                        <div className="spinner-border" role="status">
                            <span className="sr-only">Loading...</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="page-wrapper">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <h2 className="mb-4">📊 Dashboard - Tổng Quan</h2>
                    </div>
                </div>

                {/* Thống kê tổng quan */}
                <div className="row">
                    <div className="col-md-3">
                        <div className="card bg-primary text-white mb-4">
                            <div className="card-body">
                                <h5 className="card-title">Tổng Đơn Hàng</h5>
                                <h2>{stats?.totalOrders || 0}</h2>
                                <p className="mb-0">Đã hoàn thành: {stats?.completedOrders || 0}</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card bg-success text-white mb-4">
                            <div className="card-body">
                                <h5 className="card-title">Tổng Doanh Thu</h5>
                                <h2>{formatCurrency(stats?.totalRevenue || 0)}</h2>
                                <p className="mb-0">Tháng này: {formatCurrency(stats?.monthRevenue || 0)}</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card bg-info text-white mb-4">
                            <div className="card-body">
                                <h5 className="card-title">Tổng Sản Phẩm</h5>
                                <h2>{stats?.totalProducts || 0}</h2>
                                <Link to="/product" className="text-white">Xem chi tiết →</Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card bg-warning text-white mb-4">
                            <div className="card-body">
                                <h5 className="card-title">Tổng Khách Hàng</h5>
                                <h2>{stats?.totalCustomers || 0}</h2>
                                <Link to="/customer" className="text-white">Xem chi tiết →</Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Thống kê hôm nay */}
                <div className="row">
                    <div className="col-md-6">
                        <div className="card mb-4">
                            <div className="card-body">
                                <h5 className="card-title">📅 Hôm Nay</h5>
                                <div className="row">
                                    <div className="col-6">
                                        <p><strong>Đơn hàng:</strong> {stats?.todayOrders || 0}</p>
                                    </div>
                                    <div className="col-6">
                                        <p><strong>Doanh thu:</strong> {formatCurrency(stats?.todayRevenue || 0)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="card mb-4">
                            <div className="card-body">
                                <h5 className="card-title">📆 Tháng Này</h5>
                                <div className="row">
                                    <div className="col-6">
                                        <p><strong>Đơn hàng:</strong> {stats?.monthOrders || 0}</p>
                                    </div>
                                    <div className="col-6">
                                        <p><strong>Doanh thu:</strong> {formatCurrency(stats?.monthRevenue || 0)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Top sản phẩm bán chạy */}
                <div className="row">
                    <div className="col-md-6">
                        <div className="card mb-4">
                            <div className="card-body">
                                <h5 className="card-title">🔥 Top 5 Sản Phẩm Bán Chạy</h5>
                                <div className="table-responsive">
                                    <table className="table table-striped">
                                        <thead>
                                            <tr>
                                                <th>Hình ảnh</th>
                                                <th>Tên sản phẩm</th>
                                                <th>Đã bán</th>
                                                <th>Doanh thu</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {topProducts.length > 0 ? (
                                                topProducts.map((product, index) => (
                                                    <tr key={index}>
                                                        <td>
                                                            <img 
                                                                src={product.image} 
                                                                alt={product.name_product}
                                                                style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                                                            />
                                                        </td>
                                                        <td>{product.name_product}</td>
                                                        <td><span className="badge badge-primary">{product.total_sold || 0}</span></td>
                                                        <td>{formatCurrency(product.total_revenue || 0)}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="4" className="text-center">Chưa có dữ liệu</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Đơn hàng theo trạng thái */}
                    <div className="col-md-6">
                        <div className="card mb-4">
                            <div className="card-body">
                                <h5 className="card-title">📦 Đơn Hàng Theo Trạng Thái</h5>
                                <div className="table-responsive">
                                    <table className="table table-striped">
                                        <thead>
                                            <tr>
                                                <th>Trạng thái</th>
                                                <th>Số lượng</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {ordersByStatus.length > 0 ? (
                                                ordersByStatus.map((item, index) => (
                                                    <tr key={index}>
                                                        <td>{getStatusLabel(item.status)}</td>
                                                        <td><span className="badge badge-info">{item.count || 0}</span></td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="2" className="text-center">Chưa có dữ liệu</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Doanh thu theo tháng */}
                <div className="row">
                    <div className="col-12">
                        <div className="card mb-4">
                            <div className="card-body">
                                <h5 className="card-title">📈 Doanh Thu 6 Tháng Gần Nhất</h5>
                                <div className="table-responsive">
                                    <table className="table table-striped">
                                        <thead>
                                            <tr>
                                                <th>Tháng</th>
                                                <th>Số đơn hàng</th>
                                                <th>Doanh thu</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {revenueByMonth.length > 0 ? (
                                                revenueByMonth.map((item, index) => (
                                                    <tr key={index}>
                                                        <td>{item.month}</td>
                                                        <td>{item.orders || 0}</td>
                                                        <td><strong>{formatCurrency(item.revenue || 0)}</strong></td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="3" className="text-center">Chưa có dữ liệu</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="row">
                    <div className="col-12">
                        <div className="card">
                            <div className="card-body">
                                <h5 className="card-title">⚡ Thao Tác Nhanh</h5>
                                <div className="d-flex flex-wrap gap-2">
                                    <Link to="/product/create" className="btn btn-primary">Thêm Sản Phẩm</Link>
                                    <Link to="/order" className="btn btn-success">Xem Đơn Hàng</Link>
                                    <Link to="/sale/create" className="btn btn-info">Tạo Khuyến Mãi</Link>
                                    <Link to="/coupon/create" className="btn btn-warning">Tạo Mã Giảm Giá</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <footer className="footer text-center text-muted mt-4">
                    All Rights Reserved by Adminmart. Designed and Developed by <a
                        href="https://www.facebook.com/KimTien.9920/">Tiền Kim</a>.
                </footer>
            </div>
        </div>
    );
}

export default Dashboard;

