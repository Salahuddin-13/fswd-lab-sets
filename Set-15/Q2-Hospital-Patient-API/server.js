const http = require('http');
const url = require('url');
const EventEmitter = require('events');

const hospitalEvents = new EventEmitter();

hospitalEvents.on('patientAdmitted', (patient) => {
  console.log(`[Event: patientAdmitted] ${patient.name} admitted to ${patient.room} (${patient.type})`);
});

const patients = [
  { id: 1, name: 'Rohan Verma', room: '101', type: 'ICU' },
  { id: 2, name: 'Sara Ali', room: '204', type: 'General' },
  { id: 3, name: 'Vikram Singh', room: '102', type: 'ICU' },
];

// Callback-based function for patient admission
function admitPatient(patientData, callback) {
  setTimeout(() => {
    const { name, room, type } = patientData;
    if (!name || !room || !type) {
      return callback(new Error('name, room, and type are required'));
    }
    const newPatient = {
      id: patients.length ? patients[patients.length - 1].id + 1 : 1,
      name,
      room,
      type,
    };
    patients.push(newPatient);
    callback(null, newPatient);
  }, 50);
}

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const { pathname, query } = parsedUrl;

  if (pathname === '/health-check' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'Healthy', totalPatients: patients.length }));
    return;
  }

  if (pathname === '/patients' && req.method === 'GET') {
    let result = patients;
    if (query.room) {
      result = result.filter((p) => p.room.toLowerCase() === query.room.toLowerCase());
    }
    if (query.type) {
      result = result.filter((p) => p.type.toLowerCase() === query.type.toLowerCase());
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(result));
    return;
  }

  if (pathname === '/admit' && req.method === 'GET') {
    admitPatient(
      { name: query.name, room: query.room, type: query.type },
      (err, admitted) => {
        if (err) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: err.message }));
          return;
        }
        hospitalEvents.emit('patientAdmitted', admitted);
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Patient admitted', patient: admitted }));
      }
    );
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Route not found. Try /health-check, /patients?type=ICU, or /admit?name=Ali&room=301&type=General' }));
});

const PORT = 4001;
server.listen(PORT, () => {
  console.log(`Hospital Patient Record API running at http://localhost:${PORT}`);
});
