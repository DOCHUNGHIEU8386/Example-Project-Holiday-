import React from 'react';
import { Result, Button } from 'antd';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '60px 20px', textAlign: 'center' }}>
      <Result
        status="404"
        title="404"
        subTitle="Rất tiếc, trang bạn đang truy cập không tồn tại hoặc đã bị dời đi."
        extra={
          <Button type="primary" size="large" onClick={() => navigate('/')} style={{ borderRadius: 12 }}>
            Quay Về Trang Chủ
          </Button>
        }
      />
    </div>
  );
};

export default NotFound;
