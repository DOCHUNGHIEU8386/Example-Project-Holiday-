import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, Space, Popconfirm, message, Card, Typography, Tabs, Alert, Divider } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, PlayCircleOutlined, VideoCameraOutlined, FileTextOutlined } from '@ant-design/icons';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

const LessonManagement = () => {
  const { isAdmin } = useAuth();
  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    if (selectedCourseId) {
      fetchLessons(selectedCourseId);
    }
  }, [selectedCourseId]);

  const fetchCourses = async () => {
    try {
      const data = await axiosClient.get('/courses');
      setCourses(data);
      if (data.length > 0) {
        setSelectedCourseId(data[0].id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchLessons = async (courseId) => {
    setLoading(true);
    try {
      const data = await axiosClient.get(`/courses/${courseId}/lessons`);
      setLessons(data);
      if (data.length > 0) {
        setActiveLesson(data[0]);
      } else {
        setActiveLesson(null);
      }
    } catch (err) {
      message.error(err?.message || 'Không thể tải danh sách bài học cho khóa học này.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (lesson = null) => {
    setEditingLesson(lesson);
    if (lesson) {
      form.setFieldsValue({
        title: lesson.title,
        content: lesson.content,
        videoUrl: lesson.videoUrl,
        courseId: lesson.courseId || selectedCourseId,
      });
    } else {
      form.resetFields();
      form.setFieldsValue({ courseId: selectedCourseId });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (values) => {
    try {
      if (editingLesson) {
        await axiosClient.put(`/lessons/${editingLesson.id}`, values);
        message.success('Cập nhật bài học thành công!');
      } else {
        await axiosClient.post('/lessons', values);
        message.success('Thêm bài học mới thành công!');
      }
      setIsModalOpen(false);
      fetchLessons(selectedCourseId);
    } catch (err) {
      message.error(err?.message || 'Lỗi khi lưu bài học');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosClient.delete(`/lessons/${id}`);
      message.success('Xóa bài học thành công!');
      fetchLessons(selectedCourseId);
    } catch (err) {
      message.error(err?.message || 'Không thể xóa bài học này');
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
      title: 'Tên Bài Học',
      dataIndex: 'title',
      key: 'title',
      render: (text) => <Text strong>{text}</Text>,
    },
    {
      title: 'Video Link',
      dataIndex: 'videoUrl',
      key: 'videoUrl',
      render: (url) => url ? <a href={url} target="_blank" rel="noopener noreferrer">Xem Video</a> : 'Chưa có',
    },
    {
      title: 'Hành Động',
      key: 'action',
      width: 150,
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="primary"
            ghost
            icon={<EditOutlined />}
            onClick={() => handleOpenModal(record)}
          />
          <Popconfirm
            title="Xác nhận xóa bài học?"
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
            {isAdmin ? 'Quản Lý Bài Học' : 'Nội Dung Bài Học'}
          </Title>
          <Text type="secondary">Chọn khóa học để xem danh sách bài giảng tương ứng</Text>
        </div>

        <Space>
          <Select
            style={{ width: 260 }}
            value={selectedCourseId}
            onChange={(val) => setSelectedCourseId(val)}
            size="large"
          >
            {courses.map((c) => (
              <Select.Option key={c.id} value={c.id}>
                {c.title}
              </Select.Option>
            ))}
          </Select>

          {isAdmin && (
            <Button
              type="primary"
              icon={<PlusOutlined />}
              size="large"
              onClick={() => handleOpenModal()}
              style={{ borderRadius: 12 }}
            >
              Thêm Bài Học
            </Button>
          )}
        </Space>
      </div>

      {isAdmin ? (
        <Card style={{ borderRadius: 20 }}>
          <Table columns={columns} dataSource={lessons} rowKey="id" loading={loading} pagination={{ pageSize: 8 }} />
        </Card>
      ) : (
        <Card style={{ borderRadius: 20 }}>
          {lessons.length === 0 ? (
            <Alert message="Khóa học này chưa có bài học nào." type="info" showIcon />
          ) : (
            <div style={{ display: 'flex', gap: 24, minHeight: 400 }}>
              {/* Sidebar list of lessons */}
              <div style={{ width: 300, borderRight: '1px solid #e2e8f0', paddingRight: 16 }}>
                <Title level={4} style={{ marginBottom: 16 }}>
                  Danh Sách Bài Học ({lessons.length})
                </Title>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {lessons.map((lesson, idx) => (
                    <Button
                      key={lesson.id}
                      type={activeLesson?.id === lesson.id ? 'primary' : 'text'}
                      block
                      style={{
                        textAlign: 'left',
                        height: 'auto',
                        padding: '12px 14px',
                        borderRadius: 10,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                      onClick={() => setActiveLesson(lesson)}
                    >
                      <span style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {idx + 1}. {lesson.title}
                      </span>
                      <PlayCircleOutlined />
                    </Button>
                  ))}
                </div>
              </div>

              {/* Lesson viewer player */}
              <div style={{ flex: 1 }}>
                {activeLesson ? (
                  <div>
                    <Title level={3}>{activeLesson.title}</Title>
                    {activeLesson.videoUrl && (
                      <div style={{ marginBottom: 20, borderRadius: 12, overflow: 'hidden', background: '#000', padding: 12, textAlign: 'center' }}>
                        <a href={activeLesson.videoUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#38bdf8', fontSize: 16, fontWeight: 700 }}>
                          <VideoCameraOutlined style={{ marginRight: 8 }} /> Mở liên kết Video Bài Học ({activeLesson.videoUrl})
                        </a>
                      </div>
                    )}
                    <Divider />
                    <Title level={4}>
                      <FileTextOutlined style={{ marginRight: 8 }} /> Nội dung chi tiết
                    </Title>
                    <Paragraph style={{ fontSize: 16, lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>
                      {activeLesson.content || 'Bài học này chưa có nội dung văn bản.'}
                    </Paragraph>
                  </div>
                ) : (
                  <Text type="secondary">Chọn một bài học từ danh sách bên trái để bắt đầu học.</Text>
                )}
              </div>
            </div>
          )}
        </Card>
      )}

      <Modal
        title={editingLesson ? 'Chỉnh Sửa Bài Học' : 'Thêm Bài Học Mới'}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit} style={{ marginTop: 16 }}>
          <Form.Item
            name="courseId"
            label="Thuộc Khóa Học"
            rules={[{ required: true, message: 'Vui lòng chọn khóa học!' }]}
          >
            <Select placeholder="Chọn khóa học">
              {courses.map((c) => (
                <Select.Option key={c.id} value={c.id}>
                  {c.title}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="title"
            label="Tiêu Đề Bài Học"
            rules={[{ required: true, message: 'Vui lòng nhập tiêu đề bài học!' }]}
          >
            <Input placeholder="Ví dụ: Bài 1: Giới thiệu tổng quan Spring Boot" />
          </Form.Item>

          <Form.Item name="videoUrl" label="Đường Dẫn Video (URL YouTube / MP4)">
            <Input placeholder="https://www.youtube.com/watch?v=..." />
          </Form.Item>

          <Form.Item name="content" label="Nội Dung Bài Học">
            <TextArea rows={6} placeholder="Nội dung tóm tắt hoặc mã nguồn ví dụ..." />
          </Form.Item>

          <Form.Item style={{ textAlign: 'right', marginBottom: 0 }}>
            <Space>
              <Button onClick={() => setIsModalOpen(false)}>Hủy</Button>
              <Button type="primary" htmlType="submit">
                Lưu Bài Học
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default LessonManagement;
