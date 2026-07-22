import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Select, Space, Popconfirm, message, Card, Typography, Row, Col, Tag, Badge } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, BookOutlined, CheckCircleOutlined, RightOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

const CourseManagement = () => {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [myEnrollments, setMyEnrollments] = useState([]);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchCourses();
    fetchCategories();
    if (!isAdmin) {
      fetchMyEnrollments();
    }
  }, [isAdmin]);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const data = await axiosClient.get('/courses');
      setCourses(data);
    } catch (err) {
      message.error(err?.message || 'Không thể tải danh sách khóa học');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await axiosClient.get('/categories');
      setCategories(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMyEnrollments = async () => {
    try {
      const data = await axiosClient.get('/enrollments/my');
      setMyEnrollments(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenModal = (course = null) => {
    setEditingCourse(course);
    if (course) {
      form.setFieldsValue({
        title: course.title,
        description: course.description,
        price: course.price,
        categoryId: course.categoryId,
      });
    } else {
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (values) => {
    try {
      if (editingCourse) {
        await axiosClient.put(`/courses/${editingCourse.id}`, values);
        message.success('Cập nhật khóa học thành công!');
      } else {
        await axiosClient.post('/courses', values);
        message.success('Tạo khóa học mới thành công!');
      }
      setIsModalOpen(false);
      fetchCourses();
    } catch (err) {
      message.error(err?.message || 'Lỗi khi lưu thông tin khóa học');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosClient.delete(`/courses/${id}`);
      message.success('Xóa khóa học thành công!');
      fetchCourses();
    } catch (err) {
      message.error(err?.message || 'Không thể xóa khóa học');
    }
  };

  const handleEnroll = async (courseId) => {
    try {
      await axiosClient.post(`/enrollments/enroll/${courseId}`);
      message.success('Đăng ký khóa học thành công!');
      fetchMyEnrollments();
    } catch (err) {
      message.error(err?.message || 'Đăng ký thất bại hoặc bạn đã đăng ký khóa học này.');
    }
  };

  const isEnrolled = (courseId) => {
    return myEnrollments.some((e) => e.courseId === courseId);
  };

  const columns = [
    {
      title: 'Mã',
      dataIndex: 'id',
      key: 'id',
      width: 60,
    },
    {
      title: 'Tên Khóa Học',
      dataIndex: 'title',
      key: 'title',
      render: (text) => <Text strong>{text}</Text>,
    },
    {
      title: 'Danh Mục',
      dataIndex: 'categoryName',
      key: 'categoryName',
      render: (text) => <Tag color="blue">{text || 'N/A'}</Tag>,
    },
    {
      title: 'Giá (VNĐ)',
      dataIndex: 'price',
      key: 'price',
      render: (price) => <Text style={{ color: '#059669', fontWeight: 700 }}>{price ? price.toLocaleString() : 'Miễn phí'}</Text>,
    },
    {
      title: 'Hành Động',
      key: 'action',
      width: 180,
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="primary"
            ghost
            icon={<EditOutlined />}
            onClick={() => handleOpenModal(record)}
          />
          <Popconfirm
            title="Xác nhận xóa khóa học?"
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
            {isAdmin ? 'Quản Lý Khóa Học' : 'Khám Phá Khóa Học'}
          </Title>
          <Text type="secondary">
            {isAdmin ? 'Thêm, sửa, xóa và quản lý danh sách các khóa học' : 'Danh sách tất cả các khóa học trực tuyến mới nhất'}
          </Text>
        </div>
        {isAdmin && (
          <Button
            type="primary"
            icon={<PlusOutlined />}
            size="large"
            onClick={() => handleOpenModal()}
            style={{ borderRadius: 12 }}
          >
            Thêm Khóa Học
          </Button>
        )}
      </div>

      {isAdmin ? (
        <Card style={{ borderRadius: 20 }}>
          <Table columns={columns} dataSource={courses} rowKey="id" loading={loading} pagination={{ pageSize: 8 }} />
        </Card>
      ) : (
        <Row gutter={[24, 24]}>
          {courses.map((course) => {
            const enrolled = isEnrolled(course.id);
            return (
              <Col xs={24} sm={12} lg={8} key={course.id}>
                <Card
                  hoverable
                  style={{
                    borderRadius: 20,
                    overflow: 'hidden',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                  cover={
                    <div
                      style={{
                        height: 140,
                        background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: 48,
                      }}
                    >
                      <BookOutlined />
                    </div>
                  }
                >
                  <Tag color="purple" style={{ marginBottom: 12, borderRadius: 6 }}>
                    {course.categoryName || 'Chung'}
                  </Tag>
                  <Title level={4} style={{ margin: '0 0 8px 0', fontWeight: 700 }}>
                    {course.title}
                  </Title>
                  <Paragraph type="secondary" ellipsis={{ rows: 2 }} style={{ minHeight: 44 }}>
                    {course.description || 'Không có mô tả chi tiết.'}
                  </Paragraph>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
                    <Text style={{ fontSize: 18, fontWeight: 800, color: '#059669' }}>
                      {course.price ? `${course.price.toLocaleString()} VNĐ` : 'Miễn phí'}
                    </Text>

                    {enrolled ? (
                      <Button
                        type="default"
                        icon={<CheckCircleOutlined style={{ color: '#059669' }} />}
                        onClick={() => navigate('/my-enrollments')}
                        style={{ borderRadius: 10, borderColor: '#059669', color: '#059669', fontWeight: 600 }}
                      >
                        Đã Đăng Ký
                      </Button>
                    ) : (
                      <Button
                        type="primary"
                        icon={<RightOutlined />}
                        onClick={() => handleEnroll(course.id)}
                        style={{ borderRadius: 10 }}
                      >
                        Đăng Ký Học
                      </Button>
                    )}
                  </div>
                </Card>
              </Col>
            );
          })}
        </Row>
      )}

      <Modal
        title={editingCourse ? 'Chỉnh Sửa Khóa Học' : 'Thêm Khóa Học Mới'}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit} style={{ marginTop: 16 }}>
          <Form.Item
            name="title"
            label="Tên Khóa Học"
            rules={[{ required: true, message: 'Vui lòng nhập tên khóa học!' }]}
          >
            <Input placeholder="Ví dụ: Lập trình Java Spring Boot từ đầu..." />
          </Form.Item>

          <Form.Item
            name="categoryId"
            label="Danh Mục Khóa Học"
            rules={[{ required: true, message: 'Vui lòng chọn danh mục!' }]}
          >
            <Select placeholder="Chọn danh mục">
              {categories.map((cat) => (
                <Select.Option key={cat.id} value={cat.id}>
                  {cat.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="price"
            label="Học Phí (VNĐ)"
            rules={[{ required: true, message: 'Vui lòng nhập học phí!' }]}
          >
            <InputNumber style={{ width: '100%' }} min={0} placeholder="500000" formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} />
          </Form.Item>

          <Form.Item name="description" label="Mô Tả Khóa Học">
            <TextArea rows={4} placeholder="Thông tin chi tiết về nội dung khóa học..." />
          </Form.Item>

          <Form.Item style={{ textAlign: 'right', marginBottom: 0 }}>
            <Space>
              <Button onClick={() => setIsModalOpen(false)}>Hủy</Button>
              <Button type="primary" htmlType="submit">
                Lưu Khóa Học
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CourseManagement;
