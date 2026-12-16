# Employee Management Backend

## Requirements
- Java 17+
- Maven
- MySQL

## Setup
1. Create the database:
   `CREATE DATABASE employee_db;`
2. Set your MySQL password in `src/main/resources/application.properties`.
3. Open the project in IntelliJ IDEA/Eclipse and run `EmployeeBackendApplication.java`, or run `mvn spring-boot:run`.

Backend URL: `http://localhost:8080`

## APIs

| Method | URL | Purpose |
|---|---|---|
| POST | `/api/employees` | Create employee |
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/{id}` | Get employee by ID |
| DELETE | `/api/employees/{id}` | Delete employee |

POST body:
```json
{
  "name": "Vinit",
  "email": "vinit@example.com",
  "phone": "9876543210",
  "gender": "Male"
}
```

The database generates the ID. The API allows the Angular development origin `http://localhost:4200`. Update `@CrossOrigin` if your frontend uses a different origin.

Hibernate creates/updates the `employees` table. Email is unique and the backend validates required fields, email format, and 10-digit phone number.
