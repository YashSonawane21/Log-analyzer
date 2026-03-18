# Log Analyzer Dashboard

## Overview

The Log Analyzer Dashboard is a full-stack web application designed to process, analyze, and visualize system log files. It enables efficient identification of error patterns, service failures, and time-based trends, helping in faster debugging and root cause analysis.

This project reflects real-world scenarios where large volumes of log data need to be analyzed to maintain system performance and reliability.

---

## Key Features

* Upload and analyze log files
* Interactive data visualization using charts
* Error frequency analysis
* Service-wise error distribution
* Time-based error tracking
* Root cause identification
* Export reports in Excel format
* Clean and responsive dashboard interface

---

## Tech Stack

### Frontend

* React.js
* Axios
* Chart.js (react-chartjs-2)

### Backend

* Node.js
* Express.js
* Multer (file handling)
* XLSX (Excel report generation)

---

## System Architecture

1. The user uploads a log file through the frontend interface
2. The file is sent to the backend using an HTTP POST request
3. The backend processes the log data:

   * Parses each log entry
   * Identifies log levels (ERROR, WARNING, INFO)
   * Generates structured analytical data
4. The processed data is returned in JSON format
5. The frontend visualizes the data using charts and summary components

---

## Functional Modules

### Log Parsing Engine

Processes the uploaded log file line-by-line and categorizes entries based on log levels.

### Data Analysis

Performs:

* Error frequency computation
* Service-level error aggregation
* Time-based error mapping

### Visualization Dashboard

Displays:

* Bar chart for error frequency
* Pie chart for service distribution
* Line chart for error timeline

### Report Generation

Generates downloadable Excel reports including:

* Summary
* Error frequency
* Service distribution
* Timeline
* Root cause analysis

---

## Project Structure

```
Log Analyzer/
│
├── backend/
│   ├── server.js
│   ├── uploads/
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── FileUpload.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
```

---

## Installation and Setup

### Clone the repository

```bash
git clone <repository-url>
cd Log Analyzer
```

### Backend setup

```bash
cd backend
npm install
node server.js
```

### Frontend setup

```bash
cd frontend
npm install
npm start
```

---

## API Endpoints

### Upload log file

POST /upload

### Download reports

GET /download/:type

---

## Sample Input Format

```
2025-01-01 10:00:00 ERROR Database connection failed
2025-01-01 10:05:00 WARNING Memory usage high
2025-01-01 10:10:00 INFO Service started successfully
```

---

## Use Cases

* System monitoring and debugging
* Log analysis in DevOps workflows
* Error tracking in distributed systems
* Performance monitoring

---

## Future Enhancements

* Real-time log streaming using WebSockets
* Integration of anomaly detection techniques
* Authentication and role-based access control
* Cloud deployment support
* Handling large-scale log datasets

---

## Author

Yash Sonawane
Electronics and Telecommunication Engineering

---

## License

This project is intended for educational and demonstration purposes.
