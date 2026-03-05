const students = [
  { student: "mj", done: true },
  { student: "rb", done: false },
  { student: "af", done: false }
];

module.exports = {
  getAll: function() {
    return students;
  }
};
