import React, { useState, useEffect } from 'react';
import { Card, Form, Input, Button, Upload, Avatar, Typography, Tabs, message, Space, Tag, Row, Col } from 'antd';
import { UserOutlined, UploadOutlined, LockOutlined, MailOutlined, SaveOutlined } from '@ant-design/icons';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';

const { Title, Text } = Typography;

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [profileForm] = Form.useForm();
  const [passwordForm] = Form.useForm();

  useEffect(() => {
    if (user) {
      profileForm.setFieldsValue({
        fullName: user.fullName,
        email: user.email,
      });
    }
  }, [user]);

  const handleUpdateProfile = async (values) => {
    setLoading(true);
    try {
      const updatedData = await axiosClient.put('/users/profile', { fullName: values.fullName });
      updateProfile(updatedData);
      message.success('Cập nhật thông tin cá nhân thành công!');
    } catch (err) {
      message.error(err?.message || 'Không thể cập nhật hồ sơ cá nhân.');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (values) => {
    setLoading(true);
    try {
      await axiosClient.post('/auth/change-password', {
        oldPassword: values.oldPassword,
        newPassword: values.newPassword,
      });
      message.success('Đổi mật khẩu thành công!');
      passwordForm.resetFields();
    } catch (err) {
      message.error(err?.message || 'Mật khẩu cũ không chính xác.');
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarUpload = async ({ file }) => {
    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    try {
      const res = await axiosClient.post('/users/avatar', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      updateProfile(res);
      message.success('Tải lên ảnh đại diện thành công!');
    } catch (err) {
      message.error(err?.message || 'Lỗi khi tải ảnh lên.');
    } finally {
      setUploading(false);
    }
  };

  const items = [
    {
      key: '1',
      label: 'Thông Tin Cá Nhân',
      children: (
        <Form form={profileForm} layout="vertical" onFinish={handleUpdateProfile} style={{ marginTop: 16 }}>
          <Form.Item
            name="fullName"
            label="Họ và Tên"
            rules={[{ required: true, message: 'Vui lòng nhập họ tên!' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Nguyễn Văn A" size="large" />
          </Form.Item>

          <Form.Item name="email" label="Email (Không thể thay đổi)">
            <Input prefix={<MailOutlined />} disabled size="large" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />} size="large">
              Lưu Thay Đổi
            </Button>
          </Form.Item>
        </Form>
      ),
    },
    {
      key: '2',
      label: 'Đổi Mật Khẩu',
      children: (
        <Form form={passwordForm} layout="vertical" onFinish={handleChangePassword} style={{ marginTop: 16 }}>
          <Form.Item
            name="oldPassword"
            label="Mật Khẩu Hiện Tại"
            rules={[{ required: true, message: 'Vui lòng nhập mật khẩu hiện tại!' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Mật khẩu hiện tại" size="large" />
          </Form.Item>

          <Form.Item
            name="newPassword"
            label="Mật Khẩu Mới"
            rules={[
              { required: true, message: 'Vui lòng nhập mật khẩu mới!' },
              { min: 6, message: 'Mật khẩu phải dài ít nhất 6 ký tự!' },
            ]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Mật khẩu mới" size="large" />
          </Form.Item>

          <Form.Item
            name="confirmNewPassword"
            label="Xác Nhận Mật Khẩu Mới"
            dependencies={['newPassword']}
            rules={[
              { required: true, message: 'Vui lòng xác nhận mật khẩu mới!' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('newPassword') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Mật khẩu mới không khớp!'));
                },
              }),
            ]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Nhập lại mật khẩu mới" size="large" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} icon={<LockOutlined />} size="large">
              Cập Nhật Mật Khẩu
            </Button>
          </Form.Item>
        </Form>
      ),
    },
  ];

  return (
    <div>
      <Title level={2} style={{ marginBottom: 24, fontWeight: 800 }}>
        Hồ Sơ Cá Nhân
      </Title>

      <Row gutter={[24, 24]}>
        <Col xs={24} md={8}>
          <Card style={{ textAlign: 'center', borderRadius: 20 }}>
            <Avatar
              size={120}
              src={user?.avatar ? (user.avatar.startsWith('http') ? user.avatar : `http://localhost:8080${user.avatar}`) : null}
              icon={!user?.avatar && <UserOutlined />}
              style={{ backgroundColor: '#4f46e5', marginBottom: 16 }}
            />
            <Title level={4} style={{ margin: 0 }}>
              {user?.fullName}
            </Title>
            <Text type="secondary">{user?.email}</Text>
            <div style={{ marginTop: 12 }}>
              <Tag color={user?.role === 'ROLE_ADMIN' ? 'volcano' : 'blue'}>
                {user?.role === 'ROLE_ADMIN' ? 'Quản trị viên' : 'Học viên'}
              </Tag>
            </div>

            <div style={{ marginTop: 24 }}>
              <Upload customRequest={handleAvatarUpload} showUploadList={false}>
                <Button icon={<UploadOutlined />} loading={uploading} style={{ borderRadius: 10 }}>
                  Thay Ảnh Đại Diện
                </Button>
              </Upload>
            </div>
          </Card>
        </Col>

        <Col xs={24} md={16}>
          <Card style={{ borderRadius: 20 }}>
            <Tabs defaultActiveKey="1" items={items} />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Profile;
