import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/Auth';

function Settings() {
    const { user } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <div className="page-wrapper">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <h2 className="mb-4">⚙️ Cài Đặt</h2>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-3">
                        <div className="list-group">
                            <button
                                className={`list-group-item list-group-item-action ${activeTab === 'profile' ? 'active' : ''}`}
                                onClick={() => setActiveTab('profile')}
                            >
                                👤 Thông Tin Cá Nhân
                            </button>
                            <button
                                className={`list-group-item list-group-item-action ${activeTab === 'security' ? 'active' : ''}`}
                                onClick={() => setActiveTab('security')}
                            >
                                🔒 Bảo Mật
                            </button>
                            <button
                                className={`list-group-item list-group-item-action ${activeTab === 'system' ? 'active' : ''}`}
                                onClick={() => setActiveTab('system')}
                            >
                                🖥️ Hệ Thống
                            </button>
                        </div>
                    </div>

                    <div className="col-md-9">
                        {activeTab === 'profile' && (
                            <div className="card">
                                <div className="card-body">
                                    <h5 className="card-title">Thông Tin Cá Nhân</h5>
                                    <div className="form-group">
                                        <label>Họ và Tên</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={user?.fullname || ''}
                                            disabled
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            value={user?.email || ''}
                                            disabled
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Username</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={user?.username || ''}
                                            disabled
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Quyền</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={user?.id_permission?.permission || ''}
                                            disabled
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <div className="card">
                                <div className="card-body">
                                    <h5 className="card-title">Bảo Mật</h5>
                                    <div className="alert alert-info">
                                        <strong>Lưu ý:</strong> Để đổi mật khẩu, vui lòng liên hệ quản trị viên hệ thống.
                                    </div>
                                    <div className="form-group">
                                        <label>Mật khẩu hiện tại</label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            placeholder="••••••••"
                                            disabled
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Mật khẩu mới</label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            placeholder="••••••••"
                                            disabled
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Xác nhận mật khẩu mới</label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            placeholder="••••••••"
                                            disabled
                                        />
                                    </div>
                                    <button className="btn btn-primary" disabled>
                                        Đổi Mật Khẩu
                                    </button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'system' && (
                            <div className="card">
                                <div className="card-body">
                                    <h5 className="card-title">Thông Tin Hệ Thống</h5>
                                    <div className="table-responsive">
                                        <table className="table table-striped">
                                            <tbody>
                                                <tr>
                                                    <td><strong>Phiên bản hệ thống</strong></td>
                                                    <td>v1.0.0</td>
                                                </tr>
                                                <tr>
                                                    <td><strong>Database</strong></td>
                                                    <td>MySQL</td>
                                                </tr>
                                                <tr>
                                                    <td><strong>Backend Framework</strong></td>
                                                    <td>Node.js + Express</td>
                                                </tr>
                                                <tr>
                                                    <td><strong>Frontend Framework</strong></td>
                                                    <td>React.js</td>
                                                </tr>
                                                <tr>
                                                    <td><strong>Trạng thái hệ thống</strong></td>
                                                    <td><span className="badge badge-success">Hoạt động bình thường</span></td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}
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

export default Settings;

