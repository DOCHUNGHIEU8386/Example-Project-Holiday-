import React from 'react';
import { Layout, Menu } from 'antd';
import {
  DashboardOutlined,
  AppstoreOutlined,
  BookOutlined,
  ReadOutlined,
  UsergroupAddOutlined,
  UserOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const { Sider } = Layout;

const Sidebar = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const adminMenuItems = [
    {
      key: '/dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard Thống Kê',
    },
    {
      key: '/categories',
      icon: <AppstoreOutlined />,
      label: 'Quản Lý Danh Mục',
    },
    {
      key: '/courses',
      icon: <BookOutlined />,
      label: 'Quản Lý Khóa Học',
    },
    {
      key: '/lessons',
      icon: <ReadOutlined />,
      label: 'Quản Lý Bài Học',
    },
    {
      key: '/enrollments',
      icon: <UsergroupAddOutlined />,
      label: 'Quản Lý Đăng Ký',
    },
    {
      key: '/users',
      icon: <UserOutlined />,
      label: 'Quản Lý Người Dùng',
    },
    {
      key: '/roles',
      icon: <SafetyCertificateOutlined />,
      label: 'Quản Lý Vai Trò',
    },
  ];

  const studentMenuItems = [
    {
      key: '/courses',
      icon: <BookOutlined />,
      label: 'Khám Phá Khóa Học',
    },
    {
      key: '/my-enrollments',
      icon: <ReadOutlined />,
      label: 'Khóa Học Của Tôi',
    },
    {
      key: '/profile',
      icon: <UserOutlined />,
      label: 'Thông Tin Cá Nhân',
    },
  ];

  const items = isAdmin ? adminMenuItems : studentMenuItems;

  return (
    <Sider
      width={240}
      style={{
        background: '#ffffff',
        borderRight: '1px solid #e2e8f0',
        minHeight: 'calc(100vh - 64px)',
      }}
    >
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        style={{
          height: '100%',
          borderRight: 0,
          paddingTop: 12,
          fontWeight: 500,
        }}
        items={items}
        onClick={({ key }) => navigate(key)}
      />
    </Sider>
  );
};

export default Sidebar;
