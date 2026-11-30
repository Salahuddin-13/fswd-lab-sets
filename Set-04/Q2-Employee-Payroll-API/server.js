const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');
const express = require('express');

const app = express();
app.use(express.json());

const employees = [
  { id: 1, name: 'Aarav Sharma', role: 'Software Engineer', baseSalary: 60000, bonus: 8000 },
  { id: 2, name: 'Zoya Khan', role: 'UI/UX Designer', baseSalary: 52000, bonus: 6000 },
];

// Callback-based payroll calculation
function calculatePayroll(employee, callback) {
  setTimeout(() => {
    if (!employee) {
      return callback(new Error('Employee not found'));
    }
    const tax = employee.baseSalary * 0.1;
    const netPay = employee.baseSalary + employee.bonus - tax;
    callback(null, {
      id: employee.id,
      name: employee.name,
      grossPay: employee.baseSalary + employee.bonus,
      taxDeduction: tax,
      netPay,
    });
  }, 100);
}

// Demonstrate blocking vs non-blocking FS operations
const logFile = path.join(__dirname, 'payroll.log');
fs.writeFileSync(logFile, 'Payroll API initialized (blocking write)\n');
console.log('[FS Blocking] Sync log written.');

fs.readFile(logFile, 'utf8', (err, data) => {
  if (!err) {
    console.log('[FS Non-Blocking] Async log read:', data.trim());
  }
});
console.log('[FS Non-Blocking] This line executes before async read completes.');

// Express REST routes
app.get('/employees', (req, res) => {
  res.json(employees);
});

app.post('/employees', (req, res) => {
  const { name, role, baseSalary, bonus = 0 } = req.body;
  if (!name || !role || typeof baseSalary !== 'number') {
    return res.status(400).json({ error: 'name, role, and numeric baseSalary are required' });
  }
  const newEmployee = {
    id: employees.length ? employees[employees.length - 1].id + 1 : 1,
    name,
    role,
    baseSalary,
    bonus,
  };
  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

app.get('/employees/:id', (req, res) => {
  const parsedUrl = url.parse(req.originalUrl, true);
  const segments = parsedUrl.pathname.split('/').filter(Boolean);
  const extractedId = Number(segments[segments.length - 1]);

  const employee = employees.find((emp) => emp.id === extractedId);
  calculatePayroll(employee, (err, payroll) => {
    if (err) {
      return res.status(404).json({ error: err.message });
    }
    res.json({ employee, payroll });
  });
});

const API_PORT = 3000;
app.listen(API_PORT, () => {
  console.log(`Express Payroll API running on http://localhost:${API_PORT}`);
});

// Separate HTTP module health check server
const HEALTH_PORT = 3001;
const healthServer = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);
  if (parsed.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'UP', service: 'Employee Payroll API', timestamp: new Date().toISOString() }));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

healthServer.listen(HEALTH_PORT, () => {
  console.log(`Health Check server running on http://localhost:${HEALTH_PORT}/health`);
});
