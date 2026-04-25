CREATE DATABASE EPMS;
USE EPMS;

CREATE TABLE department (
    departmentcode VARCHAR(20) PRIMARY KEY,
    departmentname VARCHAR(100) NOT NULL,
    glossysalary DECIMAL(10,2) NOT NULL
);

CREATE TABLE employee (
    employeenumber INT AUTO_INCREMENT PRIMARY KEY,
    departmentcode VARCHAR(20),
    firstname VARCHAR(50),
    lastname VARCHAR(50),
    position VARCHAR(50),
    address VARCHAR(100),
    telephone VARCHAR(20),
    gender VARCHAR(10),
    hiredate DATE,

    FOREIGN KEY (departmentcode)
    REFERENCES department(departmentcode)
    ON DELETE SET NULL
);

CREATE TABLE salary (
    salaryid INT AUTO_INCREMENT PRIMARY KEY,
    employeenumber INT,
    month INT,
    totaldeduction DECIMAL(10,2),
    netsalary DECIMAL(10,2),

    FOREIGN KEY (employeenumber)
    REFERENCES employee(employeenumber)
    ON DELETE CASCADE
);
