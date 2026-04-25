/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: department
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `department` (
  `departmentcode` int(11) NOT NULL,
  `departmentname` varchar(100) NOT NULL,
  `glossysalary` decimal(10, 2) NOT NULL,
  PRIMARY KEY (`departmentcode`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: employee
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `employee` (
  `employeenumber` int(11) NOT NULL AUTO_INCREMENT,
  `departmentcode` int(11) DEFAULT NULL,
  `firstname` varchar(100) DEFAULT NULL,
  `lastname` varchar(100) DEFAULT NULL,
  `position` varchar(100) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `telephone` varchar(20) DEFAULT NULL,
  `gender` varchar(10) DEFAULT NULL,
  `hiredate` date DEFAULT NULL,
  PRIMARY KEY (`employeenumber`),
  KEY `departmentcode` (`departmentcode`),
  CONSTRAINT `employee_ibfk_1` FOREIGN KEY (`departmentcode`) REFERENCES `department` (`departmentcode`) ON DELETE
  SET
  NULL ON UPDATE CASCADE
) ENGINE = InnoDB AUTO_INCREMENT = 11 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: salary
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `salary` (
  `salaryid` int(11) NOT NULL AUTO_INCREMENT,
  `employeenumber` int(11) DEFAULT NULL,
  `month` int(11) DEFAULT NULL,
  `totaldeduction` decimal(10, 2) DEFAULT NULL,
  `netsalary` decimal(10, 2) DEFAULT NULL,
  PRIMARY KEY (`salaryid`),
  KEY `employeenumber` (`employeenumber`),
  CONSTRAINT `salary_ibfk_1` FOREIGN KEY (`employeenumber`) REFERENCES `employee` (`employeenumber`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE = InnoDB AUTO_INCREMENT = 12 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: department
# ------------------------------------------------------------

INSERT INTO
  `department` (`departmentcode`, `departmentname`, `glossysalary`)
VALUES
  (1, 'IT', 5000000.00);
INSERT INTO
  `department` (`departmentcode`, `departmentname`, `glossysalary`)
VALUES
  (2, 'HR', 80000.00);
INSERT INTO
  `department` (`departmentcode`, `departmentname`, `glossysalary`)
VALUES
  (3, 'Finance', 120000.00);
INSERT INTO
  `department` (`departmentcode`, `departmentname`, `glossysalary`)
VALUES
  (4, 'Informatiot Technology', 50000.00);
INSERT INTO
  `department` (`departmentcode`, `departmentname`, `glossysalary`)
VALUES
  (5, 'Operations', 70000.00);
INSERT INTO
  `department` (`departmentcode`, `departmentname`, `glossysalary`)
VALUES
  (6, 'IT', 4000.00);
INSERT INTO
  `department` (`departmentcode`, `departmentname`, `glossysalary`)
VALUES
  (7, 'NIT', 80000.00);

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: employee
# ------------------------------------------------------------

INSERT INTO
  `employee` (
    `employeenumber`,
    `departmentcode`,
    `firstname`,
    `lastname`,
    `position`,
    `address`,
    `telephone`,
    `gender`,
    `hiredate`
  )
VALUES
  (
    1,
    1,
    'John',
    'Doe',
    'Developer',
    'Kigali',
    '0781111111',
    'M',
    '2023-01-10'
  );
INSERT INTO
  `employee` (
    `employeenumber`,
    `departmentcode`,
    `firstname`,
    `lastname`,
    `position`,
    `address`,
    `telephone`,
    `gender`,
    `hiredate`
  )
VALUES
  (
    2,
    2,
    'Alice',
    'Smith',
    'HR Manager',
    'Kigali',
    '0782222222',
    'F',
    '2022-03-14'
  );
INSERT INTO
  `employee` (
    `employeenumber`,
    `departmentcode`,
    `firstname`,
    `lastname`,
    `position`,
    `address`,
    `telephone`,
    `gender`,
    `hiredate`
  )
VALUES
  (
    3,
    3,
    'David',
    'Brown',
    'Accountant',
    'Kigali',
    '0783333333',
    'M',
    '2021-07-20'
  );
INSERT INTO
  `employee` (
    `employeenumber`,
    `departmentcode`,
    `firstname`,
    `lastname`,
    `position`,
    `address`,
    `telephone`,
    `gender`,
    `hiredate`
  )
VALUES
  (
    4,
    4,
    'John',
    'Doe',
    'Developer',
    'Kigali',
    '0788123456',
    'Male',
    '2024-01-10'
  );
INSERT INTO
  `employee` (
    `employeenumber`,
    `departmentcode`,
    `firstname`,
    `lastname`,
    `position`,
    `address`,
    `telephone`,
    `gender`,
    `hiredate`
  )
VALUES
  (
    5,
    5,
    'Eric',
    'Johnson',
    'Operations Officer',
    'Kigali',
    '0785555555',
    'M',
    '2020-11-11'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: salary
# ------------------------------------------------------------

INSERT INTO
  `salary` (
    `salaryid`,
    `employeenumber`,
    `month`,
    `totaldeduction`,
    `netsalary`
  )
VALUES
  (1, 1, 2, 20000.00, 160000.00);
INSERT INTO
  `salary` (
    `salaryid`,
    `employeenumber`,
    `month`,
    `totaldeduction`,
    `netsalary`
  )
VALUES
  (2, 2, 3, 8000.00, 216000.00);
INSERT INTO
  `salary` (
    `salaryid`,
    `employeenumber`,
    `month`,
    `totaldeduction`,
    `netsalary`
  )
VALUES
  (3, 3, 1, 15000.00, 105000.00);
INSERT INTO
  `salary` (
    `salaryid`,
    `employeenumber`,
    `month`,
    `totaldeduction`,
    `netsalary`
  )
VALUES
  (4, 4, 1, 12000.00, 78000.00);
INSERT INTO
  `salary` (
    `salaryid`,
    `employeenumber`,
    `month`,
    `totaldeduction`,
    `netsalary`
  )
VALUES
  (5, 5, 3, 7000.00, 189000.00);

/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
