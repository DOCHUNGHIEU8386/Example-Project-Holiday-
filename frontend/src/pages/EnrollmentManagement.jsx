import React, { useEffect, useState } from 'react';
import { Table, Button, Select, Tag, Space, Popconfirm, message, Card, Typography, Row, Col } from 'antd';
import { DeleteOutlined, BookOutlined, ReadOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';

const { Title, Text } = Typography;

const EnrollmentManagement = () => {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchEnrollments();
  }, [isAdmin]);

  const fetchEnrollments = async () => {
    setLoading(true);
    try {
      const endpoint = isAdmin ? '/enrollments' : '/enrollments/my';
      const data = await axiosClient.get(endpoint);
      setEnrollments(data);
    } catch (err) {
      message.error(err?.message || 'Không thể tải danh sách đăng ký khóa học.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await axiosClient.put(`/enrollments/${id}?status=${status}`);
      message.success('Cập nhật trạng thái thành công!');
      fetchEnrollments();
    } catch (err) {
      message.error(err?.message || 'Không thể cập nhật trạng thái.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosClient.delete(`/enrollments/${id}`);
      message.success('Xóa bản ghi đăng ký thành công!');
      fetchEnrollments();
    } catch (err) {
      message.error(err?.message || 'Không thể xóa bản ghi đăng ký này');
    }
  };

  const columns = [
    {
      title: 'Mã',
      dataIndex: 'id',
      key: 'id',
      width: 60,
    },
    {
      title: 'Học Viên',
      dataIndex: 'userName',
      key: 'userName',
      render: (text, record) => (
        <div>
          <Text strong>{text || 'Học viên'}</Text>
          <br />
          <Text type="secondary" style={{ fontSize: 12 }}>
            {record.userEmail}
          </Text>
        </div>
      ),
    },
    {
      title: 'Khóa Học',
      dataIndex: 'courseTitle',
      key: 'courseTitle',
      render: (text) => <Text strong style={{ color: '#4f46e5' }}>{text}</Text>,
    },
    {
      title: 'Trạng Thái',
      dataIndex: 'status',
      key: 'status',
      render: (status, record) => (
        <Select
          value={status}
          onChange={(newStatus) => handleStatusChange(record.id, newStatus)}
          style={{ width: 140 }}
        >
          <Select.Option value="PENDING">
            <Tag color="gold">PENDING</Tag>
          </Select.Option>
          <Select.Option value="ACTIVE">
            <Tag color="green">ACTIVE</Tag>
          </Select.Option>
          <Select.Option value="COMPLETED">
            <Tag color="purple">COMPLETED</Tag>
          </Select.Option>
          <Select.Option value="CANCELLED">
            <Tag color="red">CANCELLED</Tag>
          </Select.Option>
        </Select>
      ),
    },
    {
      title: 'Hành Động',
      key: 'action',
      width: 100,
      render: (_, record) => (
        <Popconfirm
          title="Xóa bản ghi đăng ký này?"
          onConfirm={() => handleDelete(record.id)}
          okText="Xóa"
          cancelText="Hủy"
          okButtonProps={{ danger: true }}
        >
          <Button danger icon={<DeleteOutlined />} />
        </Popconfirm>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={2} style={{ margin: 0, fontWeight: 800 }}>
          {isAdmin ? 'Quản Lý Đăng Ký Khóa Học' : 'Khóa Học Của Tôi'}
        </Title>
        <Text type="secondary">
          {isAdmin ? 'Xem và cập nhật trạng thái tham gia các khóa học của học viên' : 'Danh sách các khóa học bạn đã đăng ký tham gia'}
        </Text>
      </div>

      {isAdmin ? (
        <Card style={{ borderRadius: 20 }}>
          <Table columns={columns} dataSource={enrollments} rowKey="id" loading={loading} pagination={{ pageSize: 8 }} />
        </Card>
      ) : (
        <Row gutter={[24, 24]}>
          {enrollments.length === 0 ? (
            <Col span={24}>
              <Card style={{ textAlign: 'center', padding: 40, borderRadius: 20 }}>
                <Title level={4}>Bạn chưa đăng ký khóa học nào.</Title>
                <Button type="primary" size="large" onClick={() => navigate('/courses')} style={{ marginTop: 12 }}>
                  Khám Phá Các Khóa Học
                </Button>
              </Card>
            </Col>
          ) : (
            enrollments.map((item) => (
              <Col xs={24} sm={12} lg={8} key={item.id}>
                <Card
                  hoverable
                  style={{ borderRadius: 20, overflow: 'hidden' }}
                  cover={
                    <div
                      style={{
                        height: 120,
                        background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: 40,
                      }}
                    >
                      <BookOutlined />
                    </div>
                  }
                >
                  <Tag color={item.status === 'ACTIVE' ? 'green' : 'blue'} style={{ marginBottom: 8 }}>
                    {item.status}
                  </Tag>
                  <Title level={4} style={{ margin: '4px 0 12px 0' }}>
                    {item.courseTitle}
                  </Title>
                  <Button
                    type="primary"
                    block
                    icon={<ReadOutlined />}
                    onClick={() => navigate('/lessons')}
                    style={{ borderRadius: 10, height: 40, marginTop: 8 }}
                  >
                    Vào Học Ngay
                  </Button>
                </Card>
              </Col>
            ))
          )}
        </Row>
      )}
    </div>
  );
};

export default EnrollmentManagement;
