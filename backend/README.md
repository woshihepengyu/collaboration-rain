# 协作数字雨 - 后端

OA 协作数字雨可视化系统的后端服务。

## 技术栈

- Spring Boot 3.2.0
- Spring Data JPA
- MySQL 8.0
- Java 17
- Maven

## 功能特性

- 协作事件数据管理
- 实时事件记录
- 按类型筛选事件
- 按时间范围查询
- 模拟数据生成
- RESTful API

## 数据库表

### collaboration_events (协作事件表)
- id: 主键
- fromEmployeeId: 发起人ID
- fromEmployeeName: 发起人姓名
- toEmployeeId: 接收人ID
- toEmployeeName: 接收人姓名
- fromDepartment: 发起人部门
- toDepartment: 接收人部门
- eventType: 事件类型 (审批/协作/消息/会议/文档共享/任务分配)
- intensity: 事件强度 (0-100)
- description: 事件描述
- eventTime: 事件时间

## 快速开始

### 前置要求

- Java 17+
- Maven 3.8+
- MySQL 8.0+

### 1. 创建数据库

```sql
CREATE DATABASE collaboration_rain CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. 配置数据库连接

编辑 `src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/collaboration_rain?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
    username: root
    password: your_password
```

### 3. 启动应用

```bash
# 进入项目目录
cd collaboration-rain-backend

# 使用 Maven 启动
mvn spring-boot:run

# 或先打包再运行
mvn clean package
java -jar target/collaboration-rain-1.0.0.jar
```

### 4. 生成模拟数据

启动后，使用 curl 或 Postman 生成模拟数据：

```bash
curl -X POST http://localhost:8082/api/rain/events/generate-mock
```

## API 接口

### 获取所有事件
```
GET /api/rain/events
```

### 获取最近N小时的事件
```
GET /api/rain/events/recent/{hours}
```

### 根据类型获取事件
```
GET /api/rain/events/type/{type}
```

### 生成模拟事件
```
POST /api/rain/events/generate-mock
```

### 添加新事件
```
POST /api/rain/events
Content-Type: application/json

{
  "fromEmployeeId": 1,
  "fromEmployeeName": "张三",
  "toEmployeeId": 2,
  "toEmployeeName": "李四",
  "fromDepartment": "技术研发部",
  "toDepartment": "产品部",
  "eventType": "协作",
  "intensity": 75,
  "description": "发起协作邀请"
}
```

## 项目结构

```
collaboration-rain-backend/
├── src/main/java/com/oa/rain/
│   ├── CollaborationRainApplication.java  # 主启动类
│   ├── controller/                         # 控制器
│   │   └── RainController.java
│   ├── service/                            # 服务层
│   │   └── RainService.java
│   ├── repository/                         # 数据访问层
│   │   └── CollaborationEventRepository.java
│   ├── entity/                             # 实体类
│   │   └── CollaborationEvent.java
│   └── dto/                                # 数据传输对象
│       ├── ApiResponse.java
│       └── RainDataDTO.java
├── src/main/resources/
│   └── application.yml                     # 配置文件
└── pom.xml                                 # Maven 配置
```

## 开发说明

### 代码风格
- 遵循 Google Java Style Guide
- 使用 Lombok 简化代码
- 使用 Spring Boot 注解

### 测试
```bash
mvn test
```

### 构建
```bash
mvn clean package
```

## 常见问题

### Q1: 连接数据库失败？
检查 MySQL 服务是否启动，用户名密码是否正确，端口是否开放。

### Q2: 端口冲突？
修改 `application.yml` 中的 `server.port` 配置。

## 许可证

MIT
