package com.example.todo.service;

import com.example.todo.model.Todo;
import com.example.todo.repository.TodoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class TodoService {

    private final TodoRepository todoRepository;

    public TodoService(TodoRepository todoRepository) {
        this.todoRepository = todoRepository;
    }

    public List<Todo> findAll() {
        return todoRepository.findAllByOrderByIdAsc();
    }

    public Optional<Todo> findById(Long id) {
        return todoRepository.findById(id);
    }

    @Transactional
    public Todo create(Todo todo) {
        return todoRepository.save(todo);
    }

    @Transactional
    public Optional<Todo> update(Long id, Todo updates) {
        return todoRepository.findById(id)
                .map(existing -> {
                    if (updates.getTitle() != null && !updates.getTitle().isBlank()) {
                        existing.setTitle(updates.getTitle());
                    }
                    existing.setCompleted(updates.isCompleted());
                    return todoRepository.save(existing);
                });
    }

    @Transactional
    public Optional<Todo> toggleComplete(Long id) {
        return todoRepository.findById(id)
                .map(todo -> {
                    todo.setCompleted(!todo.isCompleted());
                    return todoRepository.save(todo);
                });
    }

    @Transactional
    public boolean deleteById(Long id) {
        if (todoRepository.existsById(id)) {
            todoRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
