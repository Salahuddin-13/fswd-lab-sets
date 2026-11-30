// Student Object in JavaScript

const student = {
  name: 'Mohammed Salahuddin',
  age: 21,
  marks: {
    webDevelopment: 94,
    dbms: 89,
    operatingSystems: 91,
  },
  getTotalMarks() {
    return this.marks.webDevelopment + this.marks.dbms + this.marks.operatingSystems;
  },
};

function displayStudent(s) {
  console.log('--- Student Details ---');
  console.log(`Name  : ${s.name}`);
  console.log(`Age   : ${s.age}`);
  console.log(`Marks : Web Dev=${s.marks.webDevelopment}, DBMS=${s.marks.dbms}, OS=${s.marks.operatingSystems}`);
  console.log(`Total : ${s.getTotalMarks()} / 300`);
}

displayStudent(student);
