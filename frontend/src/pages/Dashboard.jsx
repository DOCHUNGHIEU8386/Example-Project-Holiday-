import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Typography, Spin, Table, Tag, Space, Alert } from 'antd';
import {
  BookOutlined,
  UserOutlined,
  DollarCircleOutlined,
  FileDoneOutlined,
  RiseOutlined,
} from '@ant-design/icons';
import axiosClient from '../api/axiosClient';

const { Title, Text } = Typography;

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentEnrollments, setRecentEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const resStats = await axiosClient.get('/dashboard');
      setStats(resStats);

      const resEnrollments = await axiosClient.get('/enrollments');
      setRecentEnrollments(resEnrollments.slice(0, 5));
    } catch (err) {
      setError(err?.message || 'Không thể tải dữ liệu thống kê.');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: 'Mã',
      dataIndex: 'id',
      key: 'id',
      width: 70,
    },
    {
      title: 'Học Viên',
      dataIndex: 'userName',
      key: 'userName',
      render: (text) => <Text strong>{text}</Text>,
    },
    {
      title: 'Khóa Học',
      dataIndex: 'courseTitle',
      key: 'courseTitle',
    },
    {
      title: 'Trạng Thái',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = 'blue';
        if (status === 'ACTIVE') color = 'green';
        if (status === 'COMPLETED') color = 'purple';
        if (status === 'CANCELLED') color = 'red';
        return <Tag color={color}>{status}</Tag>;
      },
    },
  ];

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: 80 }}>
        <Spin size="large" tip="Đang tải dữ liệu bảng điều khiển..." />
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={2} style={{ margin: 0, fontWeight: 800 }}>
          Dashboard Thống Kê
        </Title>
        <Text type="secondary">Tổng quan hoạt động hệ thống E-Learning</Text>
      </div>

      {error && <Alert message={error} type="error" showIcon style={{ marginBottom: 24 }} />}

      <Row gutter={[20, 20]}>
        <Col xs={24} sm={12} lg={6}>
          <Card
            bordered={false}
            style={{
              background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
              color: '#fff',
              borderRadius: 20,
            }}
          >
            <Statistic
              title={<span style={{ color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>Tổng Khóa Học</span>}
              value={stats?.totalCourses || 0}
              prefix={<BookOutlined style={{ marginRight: 8 }} />}
              valueStyle={{ color: '#fff', fontWeight: 800, fontSize: 32 }}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card
            bordered={false}
            style={{
              background: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)',
              color: '#fff',
              borderRadius: 20,
            }}
          >
            <Statistic
              title={<span style={{ color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>Tổng Học Viên</span>}
              value={stats?.totalStudents || 0}
              prefix={<UserOutlined style={{ marginRight: 8 }} />}
              valueStyle={{ color: '#fff', fontWeight: 800, fontSize: 32 }}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card
            bordered={false}
            style={{
              background: 'linear-gradient(135deg, #059669 0%, #34d399 100%)',
              color: '#fff',
              borderRadius: 20,
            }}
          >
            <Statistic
              title={<span style={{ color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>Doanh Thu (VNĐ)</span>}
              value={stats?.totalRevenue || 0}
              precision={0}
              prefix={<DollarCircleOutlined style={{ marginRight: 8 }} />}
              valueStyle={{ color: '#fff', fontWeight: 800, fontSize: 32 }}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card
            bordered={false}
            style={{
              background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
              color: '#fff',
              borderRadius: 20,
            }}
          >
            <Statistic
              title={<span style={{ color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>Đăng Ký Mới</span>}
              value={recentEnrollments?.length || 0}
              prefix={<RiseOutlined style={{ marginRight: 8 }} />}
              valueStyle={{ color: '#fff', fontWeight: 800, fontSize: 32 }}
            />
          </Card>
        </Col>
      </Row>

      <div style={{ marginTop: 32 }}>
        <Card title="Đăng ký khóa học mới nhất" style={{ borderRadius: 20 }}>
          <Table
            dataSource={recentEnrollments}
            columns={columns}
            rowKey="id"
            pagination={false}
          />
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
