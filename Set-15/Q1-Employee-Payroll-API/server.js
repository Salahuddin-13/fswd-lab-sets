const http = require('http');
const url = require('url');
const express = require('express');

const app = express();
app.use(express.json());

const employees = [
  { id: 101, name: 'Aarav Sharma', department: 'Engineering', basicPay: 70000, hra: 14000 },
  { id: 102, name: 'Meera Nair', department: 'Product', basicPay: 65000, hra: 13000 },
];

function computePayroll(employee, callback) {
  setTimeout(() => {
    if (!employee) {
      return callback(new Error('Employee record not found'));
    }
    const deductions = employee.basicPay * 0.12;
    const netSalary = employee.basicPay + employee.hra - deductions;
    callback(null, {
      employeeId: employee.id,
      name: employee.name,
      grossSalary: employee.basicPay + employee.hra,
      deductions,
      netSalary,
    });
  }, 80);
}

app.get('/employees', (req, res) => {
  res.json(employees);
});

app.get('/employees/:id', (req, res) => {
  const parsedUrl = url.parse(req.originalUrl, true);
  const parts = parsedUrl.pathname.split('/').filter(Boolean);
  const empId = Number(parts[parts.length - 1]);

  const employee = employees.find((e) => e.id === empId);
  computePayroll(employee, (err, payroll) => {
    if (err) return res.status(404).json({ error: err.message });
    res.json(payroll);
  });
});

app.listen(3000, () => {
  console.log('Employee Payroll API running on http://localhost:3000');
});

const healthServer = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);
  if (parsed.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'OK', service: 'Payroll Health Check' }));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

healthServer.listen(3001, () => {
  console.log('Health check server running on http://localhost:3001/health');
});
