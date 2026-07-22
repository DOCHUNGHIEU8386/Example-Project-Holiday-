# TÀI LIỆU ĐẶC TẢ YÊU CẦU PHẦN MỀM (SRS)
## DỰ ÁN: HỆ THỐNG QUẢN LÝ KHÓA HỌC TRỰC TUYẾN (E-LEARNING MANAGEMENT SYSTEM)

---

## MỤC LỤC

1. [1. Mục đích](#1-mục-đích)
2. [2. Phạm vi](#2-phạm-vi)
3. [3. Tổng quan hệ thống](#3-tổng-quan-hệ-thống)
4. [4. Thuật ngữ & Định nghĩa](#4-thuật-ngữ--định-nghĩa)
5. [5. Phân quyền người dùng](#5-phân-quyền-người-dùng)
6. [6. Sơ đồ Use Case](#6-sơ-đồ-use-case)
7. [7. Sơ đồ hoạt động (Activity Diagram)](#7-sơ-đồ-hoạt-động-activity-diagram)
8. [8. Sơ đồ trạng thái (State Diagram)](#8-sơ-đồ-trạng-thái-state-diagram)
9. [9. Sơ đồ luồng xử lý (Processing Flow)](#9-sơ-đồ-luồng-xử-lý-processing-flow)
10. [10. Sơ đồ trang web (Site Map)](#10-sơ-đồ-trang-web-site-map)
11. [11. Phân quyền chi tiết API](#11-phân-quyền-chi-tiết-api)
12. [12. Đặc tả chi tiết chức năng](#12-đặc-tả-chi-tiết-chức-năng)
13. [13. Giao diện người dùng](#13-giao-diện-người-dùng)
14. [14. Mô tả dữ liệu (Database Schema)](#14-mô-tả-dữ-liệu-database-schema)
15. [15. Quy tắc Validation](#15-quy-tắc-validation)
16. [16. Hệ thống Thông báo & Cảnh báo](#16-hệ-thống-thông-báo--cảnh-báo)

---

## 1. Mục đích

Tài liệu Đặc tả Yêu cầu Phần mềm (SRS) này mô tả chi tiết các yêu cầu nghiệp vụ, chức năng, phi chức năng, cấu trúc cơ sở dữ liệu và thiết kế giao diện cho **Hệ thống Quản lý Khóa học Trực tuyến (E-Learning Management System)**. 

Mục đích của tài liệu nhằm:
- Làm căn cứ kỹ thuật để kiểm thử, vận hành và nghiệm thu hệ thống.
- Đảm bảo tính đồng bộ hoàn chỉnh 100% giữa tài liệu phân tích nghiệp vụ và cấu trúc source code hiện tại (Spring Boot Java 17 backend và ReactJS frontend).
- Hướng dẫn chi tiết cho các thành viên phát triển hệ thống về cách hoạt động của các API, bộ lọc bảo mật, phân quyền người dùng và luồng xử lý dữ liệu.

---

## 2. Phạm vi

Hệ thống tập trung giải quyết các bài toán cốt lõi của một nền tảng học tập trực tuyến (E-Learning), cụ thể như sau:

### Trong phạm vi hệ thống (In-Scope)
- **Hệ thống Bảo mật & Xác thực**: Đăng nhập, đăng ký tài khoản học viên, đăng xuất, đổi mật khẩu và khôi phục mật khẩu tạm thời.
- **Quản lý danh mục bài học (Category)**: Phân loại khóa học theo các chủ đề giảng dạy khác nhau.
- **Quản lý khóa học (Course)**: Lưu trữ thông tin chi tiết về khóa học bao gồm tiêu đề, mô tả, học phí và danh mục trực thuộc.
- **Quản lý bài học (Lesson)**: Hệ thống bài giảng dạng văn bản tích hợp liên kết video bài giảng phục vụ cho học tập trực quan.
- **Quản lý đăng ký khóa học (Enrollment)**: Tiếp nhận học viên tự đăng ký khóa học và cho phép quản trị viên phê duyệt trạng thái đăng ký.
- **Quản lý người dùng & vai trò (User & Role)**: Hệ thống hóa thông tin tài khoản, phân chia quyền hạn quản lý rõ ràng.
- **Dashboard thống kê**: Tổng hợp dữ liệu trực quan về số lượng khóa học, học viên và tổng doanh thu thực tế.

### Ngoài phạm vi hệ thống (Out-of-Scope)
- Thanh toán trực tuyến tích hợp cổng thanh toán (chỉ thực hiện mô phỏng thông qua duyệt trạng thái đăng ký).
- Tương tác trực tuyến (Livestream, Chat trực tiếp giữa giảng viên và học viên).
- Diễn đàn thảo luận và bài tập trắc nghiệm tự động chấm điểm.

---

## 3. Tổng quan hệ thống

Hệ thống được thiết kế theo kiến trúc Client - Server tách biệt, cụ thể:
- **Backend (API Server)**: Spring Boot 3.3.5, Spring Security bảo mật bằng JWT (JSON Web Token), Spring Data JPA tương tác với MySQL 8.x database.
- **Frontend (Client App)**: ReactJS (Vite), thư viện giao diện Ant Design (antd) hiện đại, Axios làm cổng giao tiếp kết nối API.

Hệ thống hỗ trợ 2 nhóm đối tượng sử dụng chính:
1. **Quản trị viên (Admin)**: Toàn quyền cấu hình hệ thống, quản lý danh mục, khóa học, bài học, phân quyền người dùng và theo dõi hoạt động đăng ký học tập.
2. **Học viên (Student)**: Tìm kiếm, đăng ký khóa học, cập nhật hồ sơ cá nhân và tham gia học các bài học trực tuyến của các khóa học đã được đăng ký thành công.

---

## 4. Thuật ngữ & Định nghĩa

| Thuật ngữ | Định nghĩa / Diễn giải |
|:---|:---|
| **JWT (JSON Web Token)** | Chuỗi ký tự mã hóa được sử dụng để xác thực danh tính người dùng trong các yêu cầu API không trạng thái (Stateless). |
| **ROLE_ADMIN** | Vai trò Quản trị viên, có toàn quyền CRUD trên tất cả các tài nguyên hệ thống. |
| **ROLE_STUDENT** | Vai trò Học viên, có quyền cập nhật thông tin cá nhân, đăng ký học và học các khóa học đã được kích hoạt. |
| **Category** | Danh mục dùng để nhóm các khóa học có cùng chủ đề (ví dụ: Lập trình, Ngoại ngữ). |
| **Course** | Khóa học cụ thể, chứa thông tin tiêu đề, mô tả, giá tiền và liên kết đến một Category. |
| **Lesson** | Bài học chi tiết trực thuộc một khóa học, chứa nội dung bài học và đường dẫn video học tập. |
| **Enrollment** | Bản ghi thể hiện mối quan hệ đăng ký học của một User đối với một Course, đi kèm trạng thái cụ thể. |
| **DTO (Data Transfer Object)** | Các đối tượng đóng gói dữ liệu truyền tải giữa Client và Server nhằm tối ưu bảo mật và cấu trúc dữ liệu. |
| **BCrypt** | Thuật toán băm một chiều được sử dụng để mã hóa mật khẩu của người dùng trước khi lưu vào cơ sở dữ liệu. |

---

## 5. Phân quyền người dùng

Quyền truy cập hệ thống được chia làm 3 mức chính:
1. **Khách (GUEST - Chưa đăng nhập)**:
   - Chỉ được phép đăng nhập, đăng ký tài khoản học viên mới, hoặc yêu cầu cấp lại mật khẩu tạm thời.
   - Được phép xem danh sách danh mục (Category) và khóa học công khai (Course) nhưng không thể xem nội dung bài học chi tiết.
2. **Học viên (ROLE_STUDENT)**:
   - Thừa hưởng các quyền của Khách.
   - Có quyền sửa đổi thông tin cá nhân, tải lên ảnh đại diện và thay đổi mật khẩu của mình.
   - Tự đăng ký khóa học (Enrollment tạo ra mặc định có trạng thái `ACTIVE`).
   - Vào học (xem danh sách bài học và nội dung chi tiết bài học bao gồm video) **chỉ khi đã đăng ký khóa học đó**.
3. **Quản trị viên (ROLE_ADMIN)**:
   - Có quyền truy cập trang Dashboard thống kê hệ thống (tổng khóa học, tổng học viên, tổng doanh thu).
   - Có toàn quyền CRUD (Thêm, sửa, xóa, xem) đối với tất cả các thực thể: User, Role, Category, Course, Lesson, Enrollment.

---

## 6. Sơ đồ Use Case

Sơ đồ Use Case dưới đây mô tả tương tác của Admin và Student với các chức năng của hệ thống:

```mermaid
graph TD
    subgraph Actors [Tác nhân]
        A[Quản trị viên - Admin]
        S[Học viên - Student]
        G[Khách - Guest]
    end

    subgraph Auth_UC [Xác thực & Tài khoản]
        UC1[Đăng nhập]
        UC2[Đăng ký tài khoản học viên]
        UC3[Đổi mật khẩu]
        UC4[Quên mật khẩu]
        UC5[Cập nhật hồ sơ & Ảnh đại diện]
    end

    subgraph Admin_UC [Quản trị viên]
        UC6[Xem thống kê doanh thu & Học viên]
        UC7[Quản lý Người dùng CRUD]
        UC8[Quản lý Vai trò CRUD]
        UC9[Quản lý Danh mục CRUD]
        UC10[Quản lý Khóa học CRUD]
        UC11[Quản lý Bài học CRUD]
        UC12[Quản lý & Duyệt Đăng ký học]
    end

    subgraph Student_UC [Học viên]
        UC13[Tìm kiếm & Xem khóa học]
        UC14[Tự đăng ký khóa học]
        UC15[Xem nội dung Bài học đã đăng ký]
    end

    G --> UC1
    G --> UC2
    G --> UC4
    G --> UC13

    S --> UC1
    S --> UC3
    S --> UC5
    S --> UC13
    S --> UC14
    S --> UC15

    A --> UC1
    A --> UC3
    A --> UC5
    A --> UC6
    A --> UC7
    A --> UC8
    A --> UC9
    A --> UC10
    A --> UC11
    A --> UC12
```

---

## 7. Sơ đồ hoạt động (Activity Diagram)

### Luồng Đăng nhập (Login Flow)
Mô tả quy trình đăng nhập hệ thống, kiểm tra thông tin xác thực và trả về JWT Token:

```mermaid
flowchart TD
    Start([Bắt đầu]) --> Input[Nhập Email và Mật khẩu]
    Input --> Request[Gửi POST /api/auth/login]
    Request --> Filter[JwtAuthenticationFilter bỏ qua kiểm tra]
    Filter --> AuthManager[AuthenticationManager xác thực]
    AuthManager --> DBCheck{Email tồn tại & Mật khẩu khớp?}
    
    DBCheck -- Không --> ReturnErr[Trả về lỗi 401 Unauthorized / Bad Credentials]
    ReturnErr --> DisplayErr[Hiển thị lỗi trên giao diện] --> Input
    
    DBCheck -- Có --> GenJWT[JwtTokenProvider tạo JWT Token]
    GenJWT --> SaveLocal[Client lưu JWT và UserInfo vào LocalStorage]
    SaveLocal --> Direct[Chuyển hướng trang tương ứng vai trò]
    Direct --> End([Kết thúc])
```

### Luồng Xem bài học (View Lesson Flow)
Mô tả quy trình kiểm tra quyền học bài giảng của học viên trước khi hiển thị nội dung:

```mermaid
flowchart TD
    Start([Bắt đầu]) --> Access[Học viên bấm Vào Học Ngay]
    Access --> ReqLessons[Gửi GET /api/courses/courseId/lessons]
    ReqLessons --> JwtCheck{JWT hợp lệ?}
    
    JwtCheck -- Không --> Err401[Trả về lỗi 401 Unauthorized] --> Login[Chuyển hướng trang Đăng nhập]
    
    JwtCheck -- Có --> RoleCheck{Vai trò của User?}
    
    RoleCheck -- ROLE_ADMIN --> GrantAdmin[Cho phép tải tất cả bài học] --> Render[Hiển thị danh sách bài học & video bài giảng]
    
    RoleCheck -- ROLE_STUDENT --> EnrollCheck{Đã đăng ký khóa học này chưa?}
    
    EnrollCheck -- Chưa --> Err400[Ném BadRequestException: You must be enrolled...]
    Err400 --> Block[Hiển thị cảnh báo yêu cầu đăng ký học]
    
    EnrollCheck -- Rồi --> GrantStudent[Tải danh sách bài học thuộc khóa học] --> Render
    Render --> End([Kết thúc])
```

---

## 8. Sơ đồ trạng thái (State Diagram)

Sơ đồ trạng thái của thực thể **Enrollment (Đăng ký khóa học)** thể hiện vòng đời tham gia khóa học của học viên:

```mermaid
stateDiagram-v2
    [*] --> PENDING : Admin tạo đăng ký học thủ công / Chưa kích hoạt
    [*] --> ACTIVE : Học viên tự đăng ký trực tuyến (Enroll Self)
    
    PENDING --> ACTIVE : Admin duyệt kích hoạt đăng ký
    PENDING --> CANCELLED : Đăng ký bị hủy bỏ hoặc từ chối
    
    ACTIVE --> COMPLETED : Học viên hoàn thành tất cả các bài học
    ACTIVE --> CANCELLED : Học viên yêu cầu hủy / Admin thu hồi quyền học
    
    COMPLETED --> [*]
    CANCELLED --> [*]
```

---

## 9. Sơ đồ luồng xử lý (Processing Flow)

Quy trình xử lý một yêu cầu HTTP API từ Frontend tới Backend và phản hồi ngược lại:

```mermaid
sequenceDiagram
    autonumber
    actor Client as React Client (Frontend)
    participant Filter as JwtAuthenticationFilter
    participant Security as SecurityConfig
    participant Controller as Controller Layer
    participant Service as Service Layer
    participant DB as MySQL Database

    Client->>Filter: Gửi yêu cầu HTTP kèm Header 'Authorization: Bearer <Token>'
    alt Token tồn tại và hợp lệ
        Filter->>Filter: Trích xuất Email từ Token
        Filter->>Filter: Thiết lập Authentication trong SecurityContextHolder
    else Token không hợp lệ / không có
        Filter->>Filter: Bỏ qua thiết lập (xử lý như Anonymous)
    end
    
    Filter->>Security: Chuyển tiếp yêu cầu
    alt Endpoint yêu cầu quyền hạn cao (ví dụ: Admin CRUD)
        Security->>Security: Kiểm tra HasAuthority trong SecurityContext
        opt Quyền không khớp
            Security-->>Client: Phản hồi 403 Forbidden
        end
    end

    Security->>Controller: Gọi phương thức API Controller tương ứng
    Controller->>Service: Gọi Service thực thi nghiệp vụ (gửi kèm DTO)
    Service->>DB: Thực hiện câu lệnh thông qua Repository (JPA)
    DB-->>Service: Trả về thực thể dữ liệu (Entity)
    opt Xảy ra lỗi nghiệp vụ (như trùng email, không tìm thấy ID)
        Service-->>Controller: Ném ResourceNotFoundException / BadRequestException
        Controller-->>Client: GlobalExceptionHandler bắt lỗi và trả về JSON lỗi (400/404)
    end
    Service->>Controller: Trả về DTO kết quả (đã mapper)
    Controller-->>Client: Trả về HTTP 200 OK kèm dữ liệu JSON
```

---

## 10. Sơ đồ trang web (Site Map)

Sơ đồ trang ReactJS cấu trúc điều hướng của hệ thống E-Learning:

```mermaid
graph TD
    Root[Trang Chủ /] --> Login[Đăng Nhập /login]
    Root --> Register[Đăng Ký /register]
    Root --> Forgot[Quên Mật Khẩu /forgot-password]
    
    Root --> Layout[Giao diện chính - Đã đăng nhập]
    
    subgraph Admin_Pages [Trang dành cho Admin]
        Layout --> Dashboard[Dashboard Thống Kê /dashboard]
        Layout --> Categories[Quản Lý Danh Mục /categories]
        Layout --> CoursesAdmin[Quản Lý Khóa Học /courses]
        Layout --> LessonsAdmin[Quản Lý Bài Học /lessons]
        Layout --> Enrollments[Quản Lý Đăng Ký /enrollments]
        Layout --> Users[Quản Lý Người Dùng /users]
        Layout --> Roles[Quản Lý Vai Trò /roles]
    end

    subgraph Student_Pages [Trang dành cho Học viên]
        Layout --> CoursesStud[Khám Phá Khóa Học /courses]
        Layout --> MyEnrollments[Khóa Học Của Tôi /my-enrollments]
        Layout --> LessonsStud[Học Bài Giảng /lessons]
        Layout --> Profile[Thông Tin Cá Nhân /profile]
    end
```

---

## 11. Phân quyền chi tiết API

| Nhóm chức năng | Phương thức | Endpoint | Phân quyền |
|:---|:---:|:---|:---|
| **Bảo mật & Xác thực** | `POST` | `/api/auth/login` | Công khai (Permit All) |
| | `POST` | `/api/auth/register` | Công khai (Permit All) |
| | `POST` | `/api/auth/logout` | Đã đăng nhập (Authenticated) |
| | `POST` | `/api/auth/change-password` | Đã đăng nhập (Authenticated) |
| | `POST` | `/api/auth/forgot-password` | Công khai (Permit All) |
| **Thống kê** | `GET` | `/api/dashboard` | Quản trị viên (`ROLE_ADMIN`) |
| **Quản lý Danh mục** | `GET` | `/api/categories` | Công khai (Permit All) |
| | `GET` | `/api/categories/{id}` | Công khai (Permit All) |
| | `POST` | `/api/categories` | Quản trị viên (`ROLE_ADMIN`) |
| | `PUT` | `/api/categories/{id}` | Quản trị viên (`ROLE_ADMIN`) |
| | `DELETE` | `/api/categories/{id}` | Quản trị viên (`ROLE_ADMIN`) |
| **Quản lý Khóa học** | `GET` | `/api/courses` | Công khai (Permit All) |
| | `GET` | `/api/courses/{id}` | Công khai (Permit All) |
| | `POST` | `/api/courses` | Quản trị viên (`ROLE_ADMIN`) |
| | `PUT` | `/api/courses/{id}` | Quản trị viên (`ROLE_ADMIN`) |
| | `DELETE` | `/api/courses/{id}` | Quản trị viên (`ROLE_ADMIN`) |
| **Quản lý Bài học** | `GET` | `/api/lessons` | Quản trị viên (`ROLE_ADMIN`) |
| | `GET` | `/api/courses/{courseId}/lessons` | Đã đăng nhập (Có check Enrollment nếu là Student) |
| | `GET` | `/api/lessons/{id}` | Đã đăng nhập (Có check Enrollment nếu là Student) |
| | `POST` | `/api/lessons` | Quản trị viên (`ROLE_ADMIN`) |
| | `PUT` | `/api/lessons/{id}` | Quản trị viên (`ROLE_ADMIN`) |
| | `DELETE` | `/api/lessons/{id}` | Quản trị viên (`ROLE_ADMIN`) |
| **Quản lý Đăng ký** | `GET` | `/api/enrollments` | Quản trị viên (`ROLE_ADMIN`) |
| | `GET` | `/api/enrollments/my` | Đã đăng nhập (Authenticated) |
| | `GET` | `/api/enrollments/{id}` | Đã đăng nhập (Authenticated) |
| | `POST` | `/api/enrollments` | Quản trị viên (`ROLE_ADMIN`) |
| | `POST` | `/api/enrollments/enroll/{courseId}` | Đã đăng nhập (Học viên tự đăng ký) |
| | `PUT` | `/api/enrollments/{id}` | Quản trị viên (`ROLE_ADMIN`) |
| | `DELETE` | `/api/enrollments/{id}` | Quản trị viên (`ROLE_ADMIN`) |
| **Quản lý Người dùng** | `GET` | `/api/users` | Quản trị viên (`ROLE_ADMIN`) |
| | `GET` | `/api/users/{id}` | Quản trị viên (`ROLE_ADMIN`) |
| | `POST` | `/api/users` | Quản trị viên (`ROLE_ADMIN`) |
| | `PUT` | `/api/users/{id}` | Quản trị viên (`ROLE_ADMIN`) |
| | `DELETE` | `/api/users/{id}` | Quản trị viên (`ROLE_ADMIN`) |
| | `GET` | `/api/users/profile` | Đã đăng nhập (Authenticated) |
| | `PUT` | `/api/users/profile` | Đã đăng nhập (Sửa hồ sơ cá nhân) |
| | `POST` | `/api/users/avatar` | Đã đăng nhập (Tải ảnh đại diện lên) |
| **Quản lý Vai trò** | `GET` | `/api/roles` | Quản trị viên (`ROLE_ADMIN`) |
| | `GET` | `/api/roles/{id}` | Quản trị viên (`ROLE_ADMIN`) |
| | `POST` | `/api/roles` | Quản trị viên (`ROLE_ADMIN`) |
| | `PUT` | `/api/roles/{id}` | Quản trị viên (`ROLE_ADMIN`) |
| | `DELETE` | `/api/roles/{id}` | Quản trị viên (`ROLE_ADMIN`) |

---

## 12. Đặc tả chi tiết chức năng

### 12.1. Nhóm chức năng: Xác thực & Tài khoản (AuthController)

#### UC-AUTH-01: Đăng nhập hệ thống (Sign In)
- **Mô tả**: Người dùng nhập email và mật khẩu để truy cập vào hệ thống.
- **Dữ liệu đầu vào**: `LoginRequest` (email, password).
- **Luồng xử lý**:
  1. Hệ thống thực hiện xác thực thông tin thông qua `AuthenticationManager`.
  2. Nếu sai email hoặc mật khẩu, hệ thống ném ra `BadCredentialsException`, client nhận mã HTTP 401.
  3. Nếu thông tin chính xác, sinh chuỗi JWT mã hóa và trả về thông tin người dùng (`accessToken`, `user` bao gồm `id`, `fullName`, `email`, `role`, `avatar`).
- **Phản hồi trả về**: `LoginResponse` (token, user thông tin).

#### UC-AUTH-02: Đăng ký học viên mới (Sign Up)
- **Mô tả**: Người dùng tự tạo tài khoản học viên trực tuyến.
- **Dữ liệu đầu vào**: `RegisterRequest` (fullName, email, password).
- **Luồng xử lý**:
  1. Hệ thống kiểm tra xem email đã tồn tại trong bảng `users` chưa. Nếu đã tồn tại, ném ra `BadRequestException` với thông báo `"Email address already in use."`.
  2. Hệ thống tìm kiếm vai trò mặc định `"ROLE_STUDENT"`. Nếu không có, ném lỗi cấu hình hệ thống.
  3. Hệ thống tiến hành mã hóa mật khẩu bằng `BCryptPasswordEncoder` và lưu vào CSDL với vai trò học viên.
- **Phản hồi trả về**: `UserResponse` chứa thông tin tài khoản vừa tạo thành công (không kèm mật khẩu).

#### UC-AUTH-03: Thay đổi mật khẩu cá nhân (Change Password)
- **Mô tả**: Người dùng đã đăng nhập tự thay đổi mật khẩu truy cập của mình.
- **Dữ liệu đầu vào**: `ChangePasswordRequest` (oldPassword, newPassword).
- **Luồng xử lý**:
  1. Lấy thông tin email từ `Principal` đã xác thực qua JWT.
  2. Kiểm tra mật khẩu cũ gửi lên có khớp với mật khẩu băm trong database hay không thông qua hàm `passwordEncoder.matches()`. Nếu không khớp, ném ra `BadRequestException` ("Incorrect old password.").
  3. Băm mật khẩu mới bằng `BCrypt` và lưu đè mật khẩu cũ vào CSDL.
- **Phản hồi trả về**: JSON chứa `"message": "Password changed successfully"`.

#### UC-AUTH-04: Quên mật khẩu & Khôi phục (Forgot Password)
- **Mô tả**: Cấp lại mật khẩu tạm thời cho người dùng khi quên mật khẩu qua hệ thống giả lập mail log.
- **Dữ liệu đầu vào**: `ForgotPasswordRequest` (email).
- **Luồng xử lý**:
  1. Kiểm tra email có tồn tại trên hệ thống không. Nếu không, ném ra `ResourceNotFoundException`.
  2. Sinh chuỗi mật khẩu ngẫu nhiên dài 8 ký tự bằng UUID: `UUID.randomUUID().toString().substring(0, 8)`.
  3. Băm mật khẩu tạm thời và lưu vào tài khoản của người dùng.
  4. Sử dụng `EmailService` để in ra mật khẩu tạm thời này trong log hệ thống (Simulated email).
- **Phản hồi trả về**: JSON chứa `"message": "Temporary password sent to email logs."`.

---

### 12.2. Nhóm chức năng: Quản lý Thống kê (DashboardController)

#### UC-DASH-01: Xem số liệu thống kê hệ thống (Get Stats)
- **Mô tả**: Cho phép quản trị viên xem nhanh hoạt động của hệ thống.
- **Vai trò thực hiện**: `ROLE_ADMIN`.
- **Luồng xử lý**:
  1. Đếm tổng số bản ghi trong bảng `courses` (`courseRepository.count()`).
  2. Đếm số lượng học viên có vai trò `"ROLE_STUDENT"` trong hệ thống.
  3. Tính tổng doanh thu bằng cách duyệt danh sách đăng ký học (`Enrollment`), chỉ lấy các đăng ký có trạng thái `"ACTIVE"` hoặc `"COMPLETED"`, sau đó cộng dồn giá tiền (`price`) của các khóa học tương ứng.
- **Phản hồi trả về**: `DashboardResponse` (totalCourses, totalStudents, totalRevenue).

---

### 12.3. Nhóm chức năng: Quản lý Danh mục (CategoryController)

#### UC-CAT-01: CRUD Danh mục bài giảng
- **Mô tả**: Quản lý các nhóm danh mục bài giảng để phân loại khóa học.
- **Các API & Phân quyền**:
  - `GET /api/categories` (Công khai): Lấy toàn bộ danh mục bài giảng.
  - `GET /api/categories/{id}` (Công khai): Lấy chi tiết một danh mục theo mã ID.
  - `POST /api/categories` (Admin): Thêm mới danh mục bài giảng. Đầu vào: `CategoryRequest` (name, description).
  - `PUT /api/categories/{id}` (Admin): Cập nhật thông tin danh mục bài giảng.
  - `DELETE /api/categories/{id}` (Admin): Xóa danh mục bài giảng khỏi CSDL.

---

### 12.4. Nhóm chức năng: Quản lý Khóa học (CourseController)

#### UC-CRS-01: CRUD Khóa học trực tuyến
- **Mô tả**: Quản lý thông tin chung về các khóa học trực tuyến.
- **Các API & Phân quyền**:
  - `GET /api/courses` (Công khai): Lấy toàn bộ danh sách khóa học kèm tên danh mục và học phí.
  - `GET /api/courses/{id}` (Công khai): Lấy chi tiết thông tin một khóa học theo ID.
  - `POST /api/courses` (Admin): Tạo mới một khóa học. Đầu vào `CourseRequest` (title, description, price, categoryId). Hệ thống sẽ kiểm tra sự tồn tại của `CategoryId` trước khi liên kết.
  - `PUT /api/courses/{id}` (Admin): Cập nhật khóa học hiện có.
  - `DELETE /api/courses/{id}` (Admin): Xóa khóa học. Nhờ ràng buộc khóa ngoại `ON DELETE CASCADE` được định nghĩa trong CSDL, tất cả bài học (`lessons`) và bản ghi đăng ký học (`enrollments`) trực thuộc khóa học này sẽ tự động bị xóa theo.

---

### 12.5. Nhóm chức năng: Quản lý Bài học (LessonController)

#### UC-LES-01: Truy cập nội dung bài học học viên (Get Lessons by Course)
- **Mô tả**: Cho phép học viên truy cập và học bài giảng thuộc một khóa học.
- **API**: `GET /api/courses/{courseId}/lessons`
- **Luồng xử lý**:
  1. Hệ thống xác định danh tính và vai trò người dùng qua email trong JWT Token.
  2. Nếu vai trò là học viên (`ROLE_STUDENT`), kiểm tra xem học viên đó đã đăng ký khóa học này chưa (có bản ghi trong bảng `enrollments` khớp giữa `userId` và `courseId` hay không).
  3. Nếu chưa đăng ký, ném ra `BadRequestException` với thông báo `"You must be enrolled in this course to access lessons."`.
  4. Nếu đã đăng ký (hoặc người gửi là Admin), trả về danh sách các bài học thuộc khóa học theo thứ tự đã lưu.

#### UC-LES-02: Xem chi tiết bài học (Get Lesson Detail)
- **Mô tả**: Lấy nội dung văn bản chi tiết và liên kết video bài giảng của một bài học.
- **API**: `GET /api/lessons/{id}`
- **Kiểm tra nghiệp vụ**: Học viên phải được đăng ký khóa học chứa bài học này mới có quyền truy cập thông tin chi tiết. Ngược lại hệ thống trả lỗi HTTP 400 Bad Request.

#### UC-LES-03: CRUD Bài giảng (Admin Only)
- **Mô tả**: Cho phép quản trị viên thêm mới bài giảng, sửa nội dung hoặc xóa bài giảng.
- **Các API**:
  - `GET /api/lessons` (Admin): Xem toàn bộ danh sách bài học hiện có trên hệ thống.
  - `POST /api/lessons` (Admin): Tạo bài học mới cho một khóa học. Đầu vào: `LessonRequest` (title, content, videoUrl, courseId).
  - `PUT /api/lessons/{id}` (Admin): Cập nhật thông tin bài giảng.
  - `DELETE /api/lessons/{id}` (Admin): Xóa bài giảng khỏi hệ thống.

---

### 12.6. Nhóm chức năng: Quản lý Đăng ký học (EnrollmentController)

#### UC-ENR-01: Học viên tự đăng ký khóa học (Enroll Self)
- **Mô tả**: Học viên tự click đăng ký tham gia một khóa học trực tuyến.
- **API**: `POST /api/enrollments/enroll/{courseId}`
- **Luồng xử lý**:
  1. Lấy thông tin học viên đăng nhập qua JWT Token.
  2. Kiểm tra xem học viên này đã đăng ký khóa học này trước đây chưa. Nếu đã tồn tại bản ghi đăng ký, ném ra `BadRequestException` ("You are already enrolled in this course.").
  3. Tạo bản ghi đăng ký mới với trạng thái mặc định kích hoạt là `"ACTIVE"`.
- **Phản hồi trả về**: `EnrollmentResponse` chứa thông tin đăng ký bao gồm mã, thông tin học viên, thông tin khóa học và trạng thái `"ACTIVE"`.

#### UC-ENR-02: Quản lý & Cập nhật trạng thái đăng ký (Admin CRUD)
- **Mô tả**: Admin tạo đăng ký học thủ công cho học viên, duyệt kích hoạt hoặc hủy đăng ký học.
- **Các API**:
  - `GET /api/enrollments` (Admin): Lấy danh sách tất cả các lượt đăng ký học của toàn hệ thống.
  - `POST /api/enrollments` (Admin): Gán học viên vào khóa học một cách thủ công. Dữ liệu: `EnrollmentRequest` (userId, courseId, status). Kiểm tra trùng lặp trước khi lưu.
  - `PUT /api/enrollments/{id}` (Admin): Thay đổi trạng thái đăng ký học. Dữ liệu gửi dạng Parameter: `?status=...` (Nhận các giá trị: `PENDING`, `ACTIVE`, `COMPLETED`, `CANCELLED`).
  - `DELETE /api/enrollments/{id}` (Admin): Xóa hẳn một bản ghi đăng ký học.

#### UC-ENR-03: Xem danh sách khóa học của tôi (Get My Enrollments)
- **Mô tả**: Cho phép học viên đã đăng nhập lấy danh sách các khóa học mà mình đang học.
- **API**: `GET /api/enrollments/my`
- **Luồng xử lý**: Lấy ID người dùng qua email của Token, truy vấn toàn bộ đăng ký học trực thuộc người dùng đó và trả về danh sách dạng DTO.

---

### 12.7. Nhóm chức năng: Quản lý Người dùng & Vai trò (UserController & RoleController)

#### UC-USR-01: Quản trị viên quản lý Người dùng CRUD
- **Mô tả**: Admin có quyền thêm mới, sửa đổi thông tin người dùng, đổi vai trò người dùng hoặc xóa tài khoản.
- **Các API**:
  - `GET /api/users` (Admin): Lấy toàn bộ danh sách tài khoản.
  - `GET /api/users/{id}` (Admin): Lấy chi tiết tài khoản theo ID.
  - `POST /api/users` (Admin): Thêm mới tài khoản. Kiểm tra email trùng lặp. Nếu không gửi password, hệ thống tự đặt mật khẩu mặc định là `"123456"`.
  - `PUT /api/users/{id}` (Admin): Sửa thông tin tài khoản và cập nhật vai trò qua `roleId`.
  - `DELETE /api/users/{id}` (Admin): Xóa vĩnh viễn tài khoản người dùng.

#### UC-USR-02: Cập nhật thông tin cá nhân (Profile Update)
- **Mô tả**: Người dùng cập nhật tên đầy đủ của bản thân.
- **API**: `PUT /api/users/profile`
- **Luồng xử lý**: Cập nhật duy nhất trường `fullName` của User dựa trên email lấy từ token xác thực.

#### UC-USR-03: Tải lên ảnh đại diện (Upload Avatar)
- **Mô tả**: Học viên hoặc admin tải tệp ảnh đại diện lên máy chủ hệ thống để hiển thị trên Header.
- **API**: `POST /api/users/avatar` (dữ liệu gửi đi ở định dạng Multipart Form Data với tham số `"file"`).
- **Luồng xử lý**:
  1. `FileStorageService` kiểm tra tính hợp lệ của tệp ảnh tải lên, tránh tấn công directory traversal (kiểm tra chuỗi `..` trong tên tệp).
  2. Tạo tên tệp ngẫu nhiên không trùng lặp dạng: `UUID.randomUUID().toString() + "_" + file.getOriginalFilename()`.
  3. Sao chép luồng byte vào thư mục cục bộ của máy chủ (`uploads/` đặt tại thư mục gốc của project).
  4. Trả về đường dẫn công khai `/uploads/<filename>`.
  5. Cập nhật đường dẫn này vào trường `avatar` của User tương ứng trong database.

#### UC-USR-04: Quản lý vai trò CRUD (RoleController)
- **Mô tả**: Quản lý các vai trò trong hệ thống giúp phân quyền xử lý.
- **Ràng buộc nghiệp vụ**: Không được phép xóa 2 vai trò mặc định của hệ thống là `ROLE_ADMIN` và `ROLE_STUDENT`. Nếu thực hiện, hệ thống chặn lại và ném ra `BadRequestException` ("Cannot delete default system roles.").
- **Các API**:
  - `GET /api/roles`: Xem tất cả vai trò.
  - `GET /api/roles/{id}`: Xem chi tiết vai trò theo ID.
  - `POST /api/roles`: Thêm vai trò mới. Kiểm tra trùng tên vai trò.
  - `PUT /api/roles/{id}`: Sửa đổi thông tin vai trò.
  - `DELETE /api/roles/{id}`: Xóa vai trò (có áp dụng kiểm tra ràng buộc nêu trên).

---

## 13. Giao diện người dùng

Giao diện hệ thống E-Learning được thiết kế bằng ReactJS tích hợp thư viện Ant Design, hỗ trợ hiển thị đáp ứng (Responsive) tốt trên các kích thước màn hình PC và Tablet.

### 13.1. Bố cục chung (AppLayout & Navigation)
- **Header**:
  - Hiển thị logo hệ thống và nút mở/thu nhỏ thanh menu (Sider).
  - Góc phải hiển thị thông tin học viên đang đăng nhập: Ảnh đại diện (avatar) dạng hình tròn và Tên người dùng.
  - Tích hợp menu thả xuống để người dùng truy cập trang sửa hồ sơ cá nhân hoặc thực hiện "Đăng xuất" khỏi hệ thống.
- **Sidebar (Menu điều hướng)**:
  - Tự động thay đổi nội dung dựa trên vai trò lưu trữ trong `AuthContext`:
    - **Sidebar Admin**: Dashboard Thống Kê, Quản Lý Danh Mục, Quản Lý Khóa Học, Quản Lý Bài Học, Quản Lý Đăng Ký, Quản Lý Người Dùng, Quản Lý Vai Trò.
    - **Sidebar Student**: Khám Phá Khóa Học, Khóa Học Của Tôi, Thông Tin Cá Nhân.

### 13.2. Mô tả các trang chính

#### 1. Màn hình Đăng nhập & Đăng ký & Quên mật khẩu
- Thiết kế dạng thẻ Card căn giữa màn hình với màu sắc chủ đạo Indigo.
- Có đầy đủ các trường nhập liệu có hiển thị biểu tượng mô tả (Email, Mật khẩu, Tên đầy đủ).
- Có thông báo xác thực lỗi trực tiếp ngay bên dưới các ô nhập liệu khi dữ liệu không hợp lệ.

#### 2. Màn hình Dashboard Thống Kê (Admin)
- Chứa 3 khối thẻ Card hiển thị số lượng lớn nổi bật kèm hiệu ứng đổ bóng mượt mà:
  - Khóa học hệ thống (Icon Sách).
  - Học viên đăng ký (Icon Người dùng).
  - Doanh thu hệ thống (định dạng VND sắc nét).

#### 3. Màn hình Khám phá Khóa học (Giao diện học viên)
- Hiển thị danh sách khóa học dưới dạng lưới Grid với các thẻ Card khóa học.
- Mỗi khóa học có ảnh nền màu gradient chủ đạo tím-xanh tự động, hiển thị tên danh mục, tiêu đề khóa học, mô tả tóm tắt (rút gọn tối đa 2 dòng kèm dấu ba chấm) và học phí.
- Nếu học viên chưa đăng ký: Hiển thị nút "Đăng Ký Học" màu xanh Indigo. Khi nhấn vào, hệ thống thực thi lệnh gửi API, hiển thị thông báo success và chuyển đổi trạng thái nút thành "Đã Đăng Ký".
- Nếu học viên đã đăng ký: Hiển thị nút "Đã Đăng Ký" kèm icon dấu tích xanh lục, khi click vào sẽ tự động điều hướng người dùng đến trang "Khóa học của tôi".

#### 4. Màn hình Khóa học của tôi (Giao diện học viên)
- Hiển thị danh sách khóa học đã được duyệt đăng ký.
- Đi kèm nút "Vào Học Ngay" để điều hướng nhanh đến trang bài học của khóa học tương ứng.

#### 5. Giao diện trang Học tập (Lesson Viewer)
- Thiết kế chia làm 2 phân vùng rõ rệt (Split layout):
  - **Bên trái (Sidebar bài học)**: Danh sách tiêu đề các bài học được đánh số thứ tự (ví dụ: 1. Tổng quan, 2. Cài đặt môi trường). Bài học đang được chọn học sẽ được tô sáng màu xanh dung chủ đạo.
  - **Bên phải (Nội dung chi tiết)**: Hiển thị tiêu đề bài giảng cỡ lớn, khung chứa liên kết xem Video giảng dạy trực tuyến, đường kẻ phân cách và nội dung bài học dạng văn bản chi tiết có giữ nguyên định dạng xuống dòng (`white-space: pre-wrap`).

#### 6. Trang Quản lý dữ liệu dạng bảng (Admin CRUD)
- Tất cả các trang quản lý người dùng, khóa học, bài học, vai trò, đăng ký của Admin đều tích hợp:
  - Bảng dữ liệu (Table Antd) có phân trang thông minh (Pagination mặc định 8 dòng/trang).
  - Bộ nút Thêm mới (nút chính phía trên bên phải màn hình), Sửa (nút biểu tượng Edit màu xanh), Xóa (nút biểu tượng Delete màu đỏ đi kèm hộp thoại Popconfirm hỏi xác nhận "Xác nhận xóa?" để tránh nhầm lẫn).

---

## 14. Mô tả dữ liệu (Database Schema)

Cơ sở dữ liệu sử dụng MySQL 8.x bao gồm 6 bảng có cấu trúc quan hệ chặt chẽ:

### 14.1. Bảng `roles` (Vai trò)
- Lưu trữ các vai trò để thực hiện phân quyền truy cập API.
- **Thực thể Java**: `Role` (`com.example.elearning.entity.Role`).

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
|:---|:---|:---|:---|
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Mã định danh vai trò |
| `name` | VARCHAR(50) | NOT NULL, UNIQUE | Tên vai trò (ví dụ: `ROLE_ADMIN`, `ROLE_STUDENT`) |
| `description` | VARCHAR(255) | NULL | Mô tả chi tiết chức năng vai trò |

### 14.2. Bảng `users` (Người dùng)
- Lưu trữ thông tin tài khoản người dùng trên hệ thống.
- **Thực thể Java**: `User` (`com.example.elearning.entity.User`).
- **Chỉ mục phụ**: `idx_users_email` trên cột `email` để tăng tốc độ tìm kiếm khi đăng nhập.

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
|:---|:---|:---|:---|
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Mã định danh người dùng |
| `full_name` | VARCHAR(100) | NOT NULL | Họ và tên đầy đủ |
| `email` | VARCHAR(100) | NOT NULL, UNIQUE | Địa chỉ email đăng nhập hệ thống |
| `password` | VARCHAR(255) | NOT NULL | Mật khẩu truy cập đã băm mã hóa |
| `role_id` | BIGINT | FOREIGN KEY -> `roles(id)` ON DELETE SET NULL | Quyền truy cập trực thuộc của người dùng |
| `avatar` | VARCHAR(255) | NULL | Đường dẫn URL tệp tin ảnh đại diện |

### 14.3. Bảng `categories` (Danh mục khóa học)
- Lưu trữ các danh mục phân loại bài học.
- **Thực thể Java**: `Category` (`com.example.elearning.entity.Category`).

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
|:---|:---|:---|:---|
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Mã định danh danh mục |
| `name` | VARCHAR(100) | NOT NULL | Tên danh mục khóa học |
| `description` | TEXT | NULL | Mô tả chi tiết về danh mục |

### 14.4. Bảng `courses` (Khóa học)
- Lưu trữ thông tin chi tiết về khóa học trực tuyến.
- **Thực thể Java**: `Course` (`com.example.elearning.entity.Course`).
- **Chỉ mục phụ**: `idx_courses_category` trên cột `category_id` để tối ưu hóa truy vấn khóa học theo danh mục.

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
|:---|:---|:---|:---|
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Mã định danh khóa học |
| `title` | VARCHAR(200) | NOT NULL | Tiêu đề khóa học trực tuyến |
| `description` | TEXT | NULL | Nội dung giới thiệu chi tiết khóa học |
| `price` | DOUBLE | NOT NULL, DEFAULT 0.0 | Giá tiền/Học phí khóa học |
| `category_id` | BIGINT | FOREIGN KEY -> `categories(id)` ON DELETE SET NULL | Danh mục phân loại của khóa học |

### 14.5. Bảng `lessons` (Bài học)
- Lưu trữ bài học chi tiết của từng khóa học trực tuyến.
- **Thực thể Java**: `Lesson` (`com.example.elearning.entity.Lesson`).
- **Chỉ mục phụ**: `idx_lessons_course` trên cột `course_id` phục vụ truy xuất nhanh bài giảng khi vào học.

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
|:---|:---|:---|:---|
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Mã định danh bài học |
| `title` | VARCHAR(200) | NOT NULL | Tiêu đề bài giảng |
| `content` | TEXT | NULL | Nội dung bài viết chi tiết bài giảng |
| `video_url` | VARCHAR(255) | NULL | Đường dẫn URL video học (Youtube, v.v.) |
| `course_id` | BIGINT | FOREIGN KEY -> `courses(id)` ON DELETE CASCADE | Khóa học sở hữu bài học này |

### 14.6. Bảng `enrollments` (Đăng ký học)
- Quản lý trạng thái học viên tham gia học các khóa học.
- **Thực thể Java**: `Enrollment` (`com.example.elearning.entity.Enrollment`).
- **Ràng buộc duy nhất**: `uk_user_course` ghép cặp giữa `user_id` và `course_id` để tránh việc một học viên có thể tạo hai bản ghi đăng ký trên cùng một khóa học.

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
|:---|:---|:---|:---|
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Mã bản ghi đăng ký |
| `user_id` | BIGINT | NOT NULL, FOREIGN KEY -> `users(id)` ON DELETE CASCADE | Học viên tham gia khóa học |
| `course_id` | BIGINT | NOT NULL, FOREIGN KEY -> `courses(id)` ON DELETE CASCADE | Khóa học học viên đăng ký |
| `status` | VARCHAR(30) | NOT NULL, DEFAULT 'ACTIVE' | Trạng thái (`PENDING`, `ACTIVE`, `COMPLETED`, `CANCELLED`) |

---

## 15. Quy tắc Validation

Kiểm tra dữ liệu đầu vào (Input Validation) được cấu hình tại lớp DTO sử dụng thư viện `jakarta.validation` kết hợp ràng buộc cơ sở dữ liệu:

### 15.1. Xác thực tài khoản & Phân quyền
- **Đăng nhập (`LoginRequest`)**:
  - `email`: Không được để trống (`@NotBlank(message = "Email is required")`), phải đúng định dạng thư điện tử (`@Email(message = "Invalid email format")`).
  - `password`: Không được để trống (`@NotBlank(message = "Password is required")`).
- **Đăng ký (`RegisterRequest`)**:
  - `fullName`: Không được để trống (`@NotBlank(message = "Full name is required")`).
  - `email`: Không được để trống, đúng định dạng email, kiểm tra xem đã tồn tại trong bảng `users` chưa.
  - `password`: Không được để trống, độ dài tối thiểu là 6 ký tự (`@Size(min = 6, message = "Password must be at least 6 characters")`).
- **Đổi mật khẩu (`ChangePasswordRequest`)**:
  - `oldPassword`: Không được để trống.
  - `newPassword`: Không được để trống, độ dài tối thiểu là 6 ký tự.

### 15.2. Nghiệp vụ Khóa học & Bài học
- **Khóa học (`CourseRequest`)**:
  - `title`: Không để trống (`@NotBlank(message = "Course title is required")`).
  - `price`: Không để trống, giá trị phải lớn hơn hoặc bằng 0 (`@PositiveOrZero(message = "Price must be greater than or equal to 0")`).
  - `categoryId`: Không được phép rỗng (`@NotNull(message = "Category ID is required")`), giá trị ID phải tồn tại trong bảng `categories`.
- **Bài học (`LessonRequest`)**:
  - `title`: Không để trống (`@NotBlank(message = "Lesson title is required")`).
  - `courseId`: Không được rỗng (`@NotNull(message = "Course ID is required")`), giá trị phải tồn tại trong bảng `courses`.

### 15.3. Vai trò & Đăng ký
- **Vai trò (`RoleRequest`)**:
  - `name`: Không để trống (`@NotBlank(message = "Role name is required")`), kiểm tra tên vai trò không được trùng lặp với vai trò đã tồn tại trong CSDL.
- **Đăng ký (`EnrollmentRequest`)**:
  - `userId`, `courseId`: Không được null, phải tồn tại trong CSDL.
  - `status`: Không được để trống, giá trị phải nằm trong tập hợp trạng thái hợp lệ (`PENDING`, `ACTIVE`, `COMPLETED`, `CANCELLED`).

---

## 16. Hệ thống Thông báo & Cảnh báo

Hệ thống thông báo và cảnh báo lỗi được đồng bộ hóa nhất quán giữa lớp Exception Handler ở Backend và giao diện hiển thị ở Frontend:

### 16.1. Các thông báo thành công hiển thị ở Frontend (React Message UI)
- **Quản lý khóa học**: 
  - Tạo mới: `"Tạo khóa học mới thành công!"`
  - Cập nhật: `"Cập nhật khóa học thành công!"`
  - Xóa: `"Xóa khóa học thành công!"`
- **Quản lý bài học**: 
  - Tạo mới: `"Thêm bài học mới thành công!"`
  - Cập nhật: `"Cập nhật bài học thành công!"`
  - Xóa: `"Xóa bài học thành công!"`
- **Quản lý đăng ký học**:
  - Tự đăng ký: `"Đăng ký khóa học thành công!"`
  - Admin duyệt/sửa: `"Cập nhật trạng thái thành công!"`
  - Admin xóa: `"Xóa bản ghi đăng ký thành công!"`
- **Hồ sơ cá nhân**:
  - Đổi mật khẩu: `"Password changed successfully"`
  - Tải ảnh đại diện: `"Upload avatar thành công!"`

### 16.2. Các lỗi hệ thống và cảnh báo (Exception & Warning Code)
Khi xảy ra lỗi tại Backend, `GlobalExceptionHandler` sẽ thu thập thông tin và trả về cấu trúc lỗi JSON có dạng:
```json
{
  "timestamp": "2026-07-22T04:34:42.000+00:00",
  "status": 400,
  "error": "Bad Request / Not Found / Validation Error",
  "message": "Chi tiết nguyên nhân lỗi"
}
```

Các Exception nghiệp vụ được quy định chi tiết như sau:

1. **ResourceNotFoundException (HTTP 404 - Không tìm thấy dữ liệu)**:
   - Xảy ra khi truy cập thực thể theo mã ID hoặc Email không tồn tại trong CSDL.
   - Ví dụ thông báo: `"Course not found with id {id}"`, `"User not found with email {email}"`, `"Category not found with id {id}"`.
   
2. **BadRequestException (HTTP 400 - Yêu cầu không hợp lệ)**:
   - Xảy ra khi vi phạm các quy tắc nghiệp vụ hệ thống.
   - Đăng ký trùng: `"Email address already in use."` hoặc `"Email already in use."`.
   - Học viên cố đăng ký lại một khóa học đã đăng ký: `"You are already enrolled in this course."` hoặc `"User is already enrolled in this course."`.
   - Truy cập bài học khi chưa đăng ký khóa học: `"You must be enrolled in this course to access lessons."` hoặc `"You must be enrolled in this course to view this lesson."`.
   - Đổi mật khẩu sai mật khẩu cũ: `"Incorrect old password."`.
   - Xóa vai trò mặc định: `"Cannot delete default system roles."`.
   
3. **MethodArgumentNotValidException (HTTP 400 - Lỗi kiểm tra dữ liệu đầu vào)**:
   - Trả về danh sách các trường vi phạm quy tắc validation kèm theo thông báo chi tiết cấu hình tại DTO.
   - Cấu trúc trả về có thêm trường `"errors"` chứa map lỗi (ví dụ: `{"email": "Invalid email format", "password": "Password must be at least 6 characters"}`).

4. **Lỗi xác thực hệ thống chung**:
   - Truy cập tài nguyên yêu cầu xác thực mà không gửi JWT: Hệ thống chặn và trả về HTTP 401 Unauthorized.
   - Người dùng có vai trò `ROLE_STUDENT` cố tình truy cập các API của Admin (ví dụ: `/api/dashboard`, `/api/users`): Spring Security chặn và trả về HTTP 403 Forbidden.