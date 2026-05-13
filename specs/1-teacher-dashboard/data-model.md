# Data Model: Teacher Dashboard

## Core Entities

### Teacher
- **Fields**:
  - id (string): Unique identifier
  - email (string): Teacher's email address
  - name (string): Teacher's full name
  - createdAt (timestamp): Account creation date
  - permissions (array): List of allowed permissions
  - classes (array): List of class IDs the teacher manages

### Student
- **Fields**:
  - id (string): Unique identifier
  - name (string): Student's full name
  - email (string): Student's email address
  - classId (string): Associated class ID
  - joinDate (timestamp): Date student joined
  - progress (object): Progress metrics
    - studyTime (number): Hours studied
    - streak (number): Current study streak
    - mastery (number): Overall mastery percentage
    - rank (number): Class rank
  - isActive (boolean): Whether student is active

### Class
- **Fields**:
  - id (string): Unique identifier
  - name (string): Class name
  - teacherId (string): ID of the teacher managing the class
  - studentIds (array): List of student IDs in the class
  - createdAt (timestamp): Class creation date
  - performanceMetrics (object): Class-wide metrics
    - avgCompletion (number): Average completion percentage
    - activeNow (number): Number of students currently active
    - masteryRate (number): Overall mastery rate

### Exercise
- **Fields**:
  - id (string): Unique identifier
  - title (string): Exercise title
  - description (string): Exercise description
  - topic (string): Subject topic
  - difficulty (enum): easy|medium|hard
  - estimatedTime (number): Estimated time in minutes
  - codeTemplate (string): Template code for the exercise
  - testCases (array): List of test cases
    - input (string): Input for the test
    - expectedOutput (string): Expected output
    - visible (boolean): Whether visible to students
  - createdAt (timestamp): Creation date
  - createdBy (string): Teacher ID who created

### StruggleAlert
- **Fields**:
  - id (string): Unique identifier
  - studentId (string): ID of struggling student
  - topic (string): Topic where student is struggling
  - count (number): Number of struggles in time period
  - priority (enum): high|medium|low
  - errorDescription (string): Description of the error/issue
  - timestamp (timestamp): When alert was created
  - resolved (boolean): Whether the alert is resolved
  - resolvedBy (string): Teacher ID who resolved
  - resolvedAt (timestamp): When resolved

### AnalyticsData
- **Fields**:
  - id (string): Unique identifier
  - type (enum): class-performance|topic-mastery|engagement|struggle-points
  - classId (string): Associated class ID (nullable)
  - topic (string): Associated topic (nullable)
  - dateRange (object): Start and end dates for the data
    - startDate (timestamp)
    - endDate (timestamp)
  - dataPoints (array): Array of data points
    - date (timestamp)
    - value (number)
  - createdAt (timestamp): When data was generated

## Relationships

### Teacher to Class
- One-to-many relationship
- A teacher can manage multiple classes
- Each class is managed by one teacher

### Class to Student
- One-to-many relationship
- A class can have multiple students
- Each student belongs to one class

### Class to Exercise
- Many-to-many relationship through assignments
- A class can have multiple exercises assigned
- An exercise can be assigned to multiple classes

### Student to Exercise
- Many-to-many relationship through submissions
- A student can submit multiple exercises
- An exercise can be submitted by multiple students

### Student to StruggleAlert
- One-to-many relationship
- A student can have multiple struggle alerts
- Each alert is associated with one student

## Validation Rules

### Teacher
- Email must be valid format
- Name must be 2-100 characters
- Permissions must be from predefined list

### Student
- Email must be valid format
- Name must be 2-100 characters
- Class ID must exist
- Progress values must be non-negative

### Class
- Name must be 2-100 characters
- Teacher ID must exist
- Student IDs must be valid and exist

### Exercise
- Title must be 10-100 characters
- Description must be 50-500 characters
- Topic must be selected from curriculum
- Difficulty must be one of easy|medium|hard
- Estimated time must be positive
- At least 3 test cases required, at least 1 visible

### StruggleAlert
- Student ID must exist
- Topic must be valid
- Priority must be high|medium|low
- Count must be positive