// Task Manager - A simple task management module
// NOTE: This code intentionally contains code smells for refactoring practice

class TaskManager {
  constructor() {
    this.tasks = [];
    this.id = 0;
  }

  // Problem 1: God method - does too many things
  addTask(title, description, priority, dueDate, assignee, tags, status) {
    var task = {};
    task.id = this.id++;
    task.title = title;
    task.description = description;
    task.priority = priority;
    task.dueDate = dueDate;
    task.assignee = assignee;
    task.tags = tags;
    task.status = status || 'pending';
    task.createdAt = new Date();
    task.updatedAt = new Date();
    
    // Inline validation (should be extracted)
    if (title == null || title == undefined || title == '') {
      console.log('Error: title is required');
      return null;
    }
    if (priority != 'low' && priority != 'medium' && priority != 'high' && priority != 'critical') {
      console.log('Error: invalid priority');
      return null;
    }
    if (dueDate != null && dueDate != undefined) {
      var d = new Date(dueDate);
      if (d.toString() == 'Invalid Date') {
        console.log('Error: invalid date');
        return null;
      }
    }
    
    this.tasks.push(task);
    console.log('Task added: ' + task.title);
    return task;
  }

  // Problem 2: Deeply nested conditionals
  getFilteredTasks(filters) {
    var result = [];
    for (var i = 0; i < this.tasks.length; i++) {
      var task = this.tasks[i];
      var match = true;
      if (filters.status) {
        if (task.status != filters.status) {
          match = false;
        } else {
          if (filters.priority) {
            if (task.priority != filters.priority) {
              match = false;
            } else {
              if (filters.assignee) {
                if (task.assignee != filters.assignee) {
                  match = false;
                } else {
                  if (filters.tags) {
                    var hasTag = false;
                    for (var j = 0; j < filters.tags.length; j++) {
                      for (var k = 0; k < task.tags.length; k++) {
                        if (task.tags[k] == filters.tags[j]) {
                          hasTag = true;
                        }
                      }
                    }
                    if (!hasTag) {
                      match = false;
                    }
                  }
                }
              }
            }
          }
        }
      }
      if (match) {
        result.push(task);
      }
    }
    return result;
  }

  // Problem 3: Magic numbers and strings
  getTaskStats() {
    var stats = {};
    stats.total = this.tasks.length;
    stats.pending = 0;
    stats.inProgress = 0;
    stats.completed = 0;
    stats.overdue = 0;
    
    for (var i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].status == 'pending') stats.pending++;
      if (this.tasks[i].status == 'in-progress') stats.inProgress++;
      if (this.tasks[i].status == 'completed') stats.completed++;
      
      if (this.tasks[i].dueDate) {
        var now = new Date();
        var due = new Date(this.tasks[i].dueDate);
        if (due < now && this.tasks[i].status != 'completed') {
          stats.overdue++;
        }
      }
    }
    
    // Magic number: 0.8 = 80% completion threshold
    if (stats.completed / stats.total > 0.8) {
      stats.health = 'good';
    } else if (stats.completed / stats.total > 0.5) {
      stats.health = 'warning';
    } else {
      stats.health = 'critical';
    }
    
    return stats;
  }

  // Problem 4: Duplicated logic
  findTaskById(id) {
    for (var i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].id == id) {
        return this.tasks[i];
      }
    }
    return null;
  }

  updateTask(id, updates) {
    var task = null;
    for (var i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].id == id) {
        task = this.tasks[i];
      }
    }
    if (task == null) {
      console.log('Task not found');
      return null;
    }
    if (updates.title) task.title = updates.title;
    if (updates.description) task.description = updates.description;
    if (updates.priority) task.priority = updates.priority;
    if (updates.status) task.status = updates.status;
    if (updates.assignee) task.assignee = updates.assignee;
    task.updatedAt = new Date();
    return task;
  }

  deleteTask(id) {
    var index = -1;
    for (var i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].id == id) {
        index = i;
      }
    }
    if (index == -1) {
      console.log('Task not found');
      return false;
    }
    this.tasks.splice(index, 1);
    return true;
  }
}

module.exports = TaskManager;
