// Utility functions
// NOTE: This code intentionally contains issues for refactoring

// Problem: No error handling, callback hell potential
function fetchData(url, callback) {
  var xhr = new XMLHttpRequest();
  xhr.open('GET', url);
  xhr.onload = function() {
    if (xhr.status == 200) {
      callback(null, JSON.parse(xhr.responseText));
    } else {
      callback('Error: ' + xhr.status, null);
    }
  };
  xhr.onerror = function() {
    callback('Network error', null);
  };
  xhr.send();
}

// Problem: Not using modern date libraries or Intl API
function formatDate(date) {
  var d = new Date(date);
  var month = d.getMonth() + 1;
  var day = d.getDate();
  var year = d.getFullYear();
  if (month < 10) month = '0' + month;
  if (day < 10) day = '0' + day;
  return year + '-' + month + '-' + day;
}

// Problem: Inefficient string building
function generateReport(tasks) {
  var report = '';
  report = report + '=== Task Report ===\n';
  report = report + 'Generated: ' + formatDate(new Date()) + '\n';
  report = report + '-------------------\n';
  for (var i = 0; i < tasks.length; i++) {
    report = report + 'Task #' + tasks[i].id + '\n';
    report = report + '  Title: ' + tasks[i].title + '\n';
    report = report + '  Status: ' + tasks[i].status + '\n';
    report = report + '  Priority: ' + tasks[i].priority + '\n';
    if (tasks[i].assignee) {
      report = report + '  Assignee: ' + tasks[i].assignee + '\n';
    }
    report = report + '-------------------\n';
  }
  report = report + 'Total: ' + tasks.length + ' tasks\n';
  return report;
}

module.exports = {
  fetchData: fetchData,
  formatDate: formatDate,
  generateReport: generateReport
};
