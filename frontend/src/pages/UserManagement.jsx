import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, Space, Popconfirm, message, Card, Typography, Tag, Avatar } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, UserOutlined } from '@ant-design/icons';
import axiosClient from '../api/axiosClient';

const { Title, Text } = Typography;

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchUsers();
    fetchRoles();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await axiosClient.get('/users');
      setUsers(data);
    } catch (err) {
      message.error(err?.message || 'Không thể tải danh sách người dùng.');
    } finally {
      setLoading(false);
    }
  };

  const fetchRoles = async () => {
    try {
      const data = await axiosClient.get('/roles');
      setRoles(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenModal = (user = null) => {
    setEditingUser(user);
    if (user) {
      const currentRole = roles.find((r) => r.name === user.role);
      form.setFieldsValue({
        fullName: user.fullName,
        email: user.email,
        roleId: currentRole ? currentRole.id : undefined,
      });
    } else {
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (values) => {
    try {
      if (editingUser) {
        await axiosClient.put(`/users/${editingUser.id}`, values);
        message.success('Cập nhật người dùng thành công!');
      } else {
        await axiosClient.post('/users', values);
        message.success('Tạo người dùng mới thành công!');
      }
      setIsModalOpen(false);
      fetchUsers();
    } catch (err) {
      message.error(err?.message || 'Có lỗi xảy ra khi lưu người dùng');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosClient.delete(`/users/${id}`);
      message.success('Xóa người dùng thành công!');
      fetchUsers();
    } catch (err) {
      message.error(err?.message || 'Không thể xóa người dùng này');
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
      title: 'Họ Và Tên',
      dataIndex: 'fullName',
      key: 'fullName',
      render: (text, record) => (
        <Space>
          <Avatar icon={<UserOutlined />} src={record.avatar ? `http://localhost:8080${record.avatar}` : null} />
          <Text strong>{text}</Text>
        </Space>
      ),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Vai Trò',
      dataIndex: 'role',
      key: 'role',
      render: (role) => (
        <Tag color={role === 'ROLE_ADMIN' ? 'volcano' : 'blue'}>
          {role === 'ROLE_ADMIN' ? 'Quản trị viên' : 'Học viên'}
        </Tag>
      ),
    },
    {
      title: 'Hành Động',
      key: 'action',
      width: 150,
      render: (_, record) => (
        <Space size="middle">
          <Button type="primary" ghost icon={<EditOutlined />} onClick={() => handleOpenModal(record)} />
          <Popconfirm
            title="Xác nhận xóa người dùng?"
            onConfirm={() => handleDelete(record.id)}
            okText="Xóa"
            cancelText="Hủy"
            okButtonProps={{ danger: true }}
          >
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <Title level={2} style={{ margin: 0, fontWeight: 800 }}>
            Quản Lý Người Dùng
          </Title>
          <Text type="secondary">Quản lý tài khoản quản trị viên và học viên trong hệ thống</Text>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={() => handleOpenModal()}
          style={{ borderRadius: 12 }}
        >
          Thêm Người Dùng
        </Button>
      </div>

      <Card style={{ borderRadius: 20 }}>
        <Table columns={columns} dataSource={users} rowKey="id" loading={loading} pagination={{ pageSize: 8 }} />
      </Card>

      <Modal
        title={editingUser ? 'Chỉnh Sửa Người Dùng' : 'Thêm Người Dùng Mới'}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit} style={{ marginTop: 16 }}>
          <Form.Item
            name="fullName"
            label="Họ và Tên"
            rules={[{ required: true, message: 'Vui lòng nhập họ và tên!' }]}
          >
            <Input placeholder="Nguyễn Văn A" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Vui lòng nhập Email!' },
              { type: 'email', message: 'Email không hợp lệ!' },
            ]}
          >
            <Input placeholder="user@example.com" />
          </Form.Item>

          <Form.Item
            name="password"
            label={editingUser ? 'Mật khẩu mới (Bỏ trống nếu giữ nguyên)' : 'Mật khẩu'}
            rules={editingUser ? [] : [{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
          >
            <Input.Password placeholder="******" />
          </Form.Item>

          <Form.Item
            name="roleId"
            label="Vai Trò"
            rules={[{ required: true, message: 'Vui lòng chọn vai trò!' }]}
          >
            <Select placeholder="Chọn vai trò">
              {roles.map((r) => (
                <Select.Option key={r.id} value={r.id}>
                  {r.name === 'ROLE_ADMIN' ? 'ROLE_ADMIN (Quản trị viên)' : 'ROLE_STUDENT (Học viên)'}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item style={{ textAlign: 'right', marginBottom: 0 }}>
            <Space>
              <Button onClick={() => setIsModalOpen(false)}>Hủy</Button>
              <Button type="primary" htmlType="submit">
                Lưu Người Dùng
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default UserManagement;
