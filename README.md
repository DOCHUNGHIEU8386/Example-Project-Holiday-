# HỆ THỐNG QUẢN LÝ KHÓA HỌC TRỰC TUYẾN (E-LEARNING SYSTEM)

Dự án Hệ thống Quản lý Khóa học Trực tuyến được xây dựng hoàn chỉnh với Backend Java 17 Spring Boot 3.x, Cơ sở dữ liệu MySQL 8.x, và Frontend ReactJS + Ant Design.

---

## 🛠 TECH STACK

- **Backend**: Java 17, Spring Boot 3.3.5, Spring Security, JWT, Spring Data JPA, Lombok, Validation, Swagger / OpenAPI.
- **Frontend**: ReactJS (Vite), React Router DOM, Axios, Ant Design (antd), Lucide Icons.
- **Database**: MySQL 8.0 (Relational schema with Foreign Keys, Unique Keys, Indexes).

---

## 🚀 HƯỚNG DẪN KHỞI CHẠY (QUICK START)

### 1. Cấu Hình Cơ Sở Dữ Liệu MySQL
1. Mở MySQL Workbench hoặc MySQL CLI.
2. Chạy file SQL khởi tạo cơ sở dữ liệu: `src/main/java/com/example/database_design.sql`
```sql
CREATE DATABASE IF NOT EXISTS elearning;
```
3. Kiểm tra thông tin kết nối trong `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/elearning?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=123456
```

---

### 2. Khởi Chạy Backend (Spring Boot)

Mở dự án trong **IntelliJ IDEA Ultimate**:
- Chọn main class: `com.example.elearning.ElearningApplication`
- Hoặc chạy lệnh trong terminal:
```bash
./gradlew bootRun
```

- **Swagger API Documentation**: `http://localhost:8080/swagger-ui.html`
- **OpenAPI JSON Spec**: `http://localhost:8080/v3/api-docs`

#### Tài khoản thử nghiệm mặc định (Seeded):
- **Admin**: `admin@elearning.com` / `123456`
- **Student**: `student@elearning.com` / `123456`

---

### 3. Khởi Chạy Frontend (ReactJS)

1. Di chuyển vào thư mục `frontend`:
```bash
cd frontend
```
2. Cài đặt dependencies và chạy giao diện phát triển:
```bash
npm install
npm run dev
```
3. Truy cập giao diện React tại: `http://localhost:5173`

---

## 📋 DANH SÁCH CHỨC NĂNG HỆ THỐNG

### 🔐 Authentication & Security
- **Login / Logout**: Đăng nhập bằng JWT Token, mã hóa mật khẩu BCrypt.
- **Register**: Học viên tự đăng ký tài khoản mới.
- **Forgot Password**: Cấp lại mật khẩu tạm thời gửi qua email log.
- **Change Password**: Đổi mật khẩu cá nhân.

### 👑 Quản Trị Viên (Admin)
- **Dashboard Thống Kê**: Xem tổng số khóa học, học viên, doanh thu hệ thống, lượt đăng ký mới.
- **CRUD User**: Thêm, sửa, xóa, tìm kiếm người dùng và phân quyền.
- **CRUD Role**: Quản lý các vai trò trong hệ thống (`ROLE_ADMIN`, `ROLE_STUDENT`).
- **CRUD Category**: Quản lý danh mục bài học.
- **CRUD Course**: Thêm, sửa, xóa thông tin khóa học, giá tiền, mô tả.
- **CRUD Lesson**: Quản lý bài học thuộc từng khóa học, nhúng video bài giảng.
- **CRUD Enrollment**: Xem và duyệt trạng thái đăng ký của học viên (`PENDING`, `ACTIVE`, `COMPLETED`, `CANCELLED`).

### 🎓 Học Viên (Student)
- **Khám phá khóa học**: Xem danh sách khóa học, tìm kiếm, đăng ký học.
- **Xem bài học**: Truy cập danh sách bài học và nội dung video/văn bản khi đã đăng ký thành công.
- **Thông tin cá nhân**: Cập nhật tên, ảnh đại diện (avatar upload), đổi mật khẩu.
