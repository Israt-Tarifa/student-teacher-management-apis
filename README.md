# Student-Teacher Management API

A simple RESTful API to manage students, teachers, and their assignments.

---

## Features
- CRUD operations for students and teachers
- Assign students to teachers
- Retrieve students of a teacher and teacher of a student
- JSON-based responses with proper error handling

---

## Tech Stack
- **Backend:** Node.js + Express / Python + Flask  
- **Database:** MongoDB / MySQL / PostgreSQL  
- **Testing:** Postman / Swagger

---

## API Endpoints

### Students
| Method | Endpoint           | Description           |
|--------|------------------|----------------------|
| GET    | `/students`       | Get all students      |
| GET    | `/students/:id`   | Get student by ID     |
| POST   | `/students`       | Add a new student     |
| PUT    | `/students/:id`   | Update student        |
| DELETE | `/students/:id`   | Delete student        |

### Teachers
| Method | Endpoint           | Description           |
|--------|------------------|----------------------|
| GET    | `/teachers`       | Get all teachers      |
| GET    | `/teachers/:id`   | Get teacher by ID     |
| POST   | `/teachers`       | Add a new teacher     |
| PUT    | `/teachers/:id`   | Update teacher        |
| DELETE | `/teachers/:id`   | Delete teacher        |

### Assignments
| Method | Endpoint                   | Description                 |
|--------|----------------------------|-----------------------------|
| POST   | `/assign`                  | Assign student to teacher   |
| GET    | `/teacher/:id/students`    | Get students of a teacher   |
| GET    | `/student/:id/teacher`     | Get teacher of a student    |

---

## Installation

```bash
git clone https://github.com/yourusername/student-teacher-api.git
cd student-teacher-api
npm install       # For Node.js
# or
pip install -r requirements.txt  # For Python
