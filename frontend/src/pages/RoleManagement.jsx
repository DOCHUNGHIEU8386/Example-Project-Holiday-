import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, Space, Popconfirm, message, Card, Typography, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import axiosClient from '../api/axiosClient';

const { Title, Text } = Typography;

const RoleManagement = () => {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    setLoading(true);
    try {
      const data = await axiosClient.get('/roles');
      setRoles(data);
    } catch (err) {
      message.error(err?.message || 'Không thể tải danh sách vai trò');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (role = null) => {
    setEditingRole(role);
    if (role) {
      form.setFieldsValue(role);
    } else {
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (values) => {
    try {
      if (editingRole) {
        await axiosClient.put(`/roles/${editingRole.id}`, values);
        message.success('Cập nhật vai trò thành công!');
      } else {
        await axiosClient.post('/roles', values);
        message.success('Tạo vai trò mới thành công!');
      }
      setIsModalOpen(false);
      fetchRoles();
    } catch (err) {
      message.error(err?.message || 'Lỗi khi lưu vai trò');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosClient.delete(`/roles/${id}`);
      message.success('Xóa vai trò thành công!');
      fetchRoles();
    } catch (err) {
      message.error(err?.message || 'Không thể xóa vai trò này');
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
      title: 'Tên Vai Trò',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <Tag color="purple" style={{ fontSize: 13, fontWeight: 700 }}>{text}</Tag>,
    },
    {
      title: 'Mô Tả',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Hành Động',
      key: 'action',
      width: 150,
      render: (_, record) => (
        <Space size="middle">
          <Button type="primary" ghost icon={<EditOutlined />} onClick={() => handleOpenModal(record)} />
          <Popconfirm
            title="Xác nhận xóa vai trò?"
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
            Quản Lý Vai Trò (Roles)
          </Title>
          <Text type="secondary">Cấu hình danh sách quyền hạn vai trò trong hệ thống</Text>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={() => handleOpenModal()}
          style={{ borderRadius: 12 }}
        >
          Thêm Vai Trò
        </Button>
      </div>

      <Card style={{ borderRadius: 20 }}>
        <Table columns={columns} dataSource={roles} rowKey="id" loading={loading} pagination={{ pageSize: 8 }} />
      </Card>

      <Modal
        title={editingRole ? 'Chỉnh Sửa Vai Trò' : 'Thêm Vai Trò Mới'}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit} style={{ marginTop: 16 }}>
          <Form.Item
            name="name"
            label="Tên Vai Trò"
            rules={[{ required: true, message: 'Vui lòng nhập tên vai trò!' }]}
          >
            <Input placeholder="Ví dụ: ROLE_TEACHER, ROLE_MODERATOR..." />
          </Form.Item>

          <Form.Item name="description" label="Mô Tả">
            <Input.TextArea rows={3} placeholder="Mô tả quyền hạn của vai trò này..." />
          </Form.Item>

          <Form.Item style={{ textAlign: 'right', marginBottom: 0 }}>
            <Space>
              <Button onClick={() => setIsModalOpen(false)}>Hủy</Button>
              <Button type="primary" htmlType="submit">
                Lưu Vai Trò
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default RoleManagement;
