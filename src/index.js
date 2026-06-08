const TaskManager = require('./taskManager');
const { formatDate, generateReport } = require('./utils');

const manager = new TaskManager();

// Add some sample tasks
manager.addTask('Fix login bug', 'Users cannot login with SSO', 'high', '2026-06-15', 'alice', ['bug', 'auth'], 'in-progress');
manager.addTask('Update docs', 'Update API documentation', 'low', '2026-06-20', 'bob', ['docs'], 'pending');
manager.addTask('Refactor DB layer', 'Migrate to new ORM', 'medium', '2026-07-01', 'charlie', ['refactor', 'db'], 'pending');

// Get stats
const stats = manager.getTaskStats();
console.log('Stats:', stats);

// Generate report
const report = generateReport(manager.tasks);
console.log(report);
