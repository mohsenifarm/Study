const students = [
  { student: "MJ", done: true },
  { student: "BJ", done: false },
  { student: "K2", done: false },
  { student: "NINO", done: true }
];

module.exports = {
  getAll: function() {
    return students;
  }
};
