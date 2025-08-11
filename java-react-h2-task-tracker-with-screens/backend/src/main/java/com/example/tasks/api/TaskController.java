package com.example.tasks.api;

import com.example.tasks.model.Task;
import com.example.tasks.repo.TaskRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:5173")
public class TaskController {

  private final TaskRepository repo;
  public TaskController(TaskRepository repo) { this.repo = repo; }

  @GetMapping
  public List<Task> all() { return repo.findAll(); }

  @PostMapping
  public ResponseEntity<Task> create(@Valid @RequestBody Task t) {
    Task saved = repo.save(t);
    return ResponseEntity.created(URI.create("/api/tasks/" + saved.getId())).body(saved);
  }

  @PutMapping("/{id}")
  public ResponseEntity<Task> update(@PathVariable Long id, @Valid @RequestBody Task t) {
    return repo.findById(id)
      .map(existing -> {
        existing.setTitle(t.getTitle());
        existing.setDone(t.isDone());
        return ResponseEntity.ok(repo.save(existing));
      })
      .orElseGet(() -> ResponseEntity.notFound().build());
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable Long id) {
    if (!repo.existsById(id)) return ResponseEntity.notFound().build();
    repo.deleteById(id);
    return ResponseEntity.noContent().build();
  }
}
