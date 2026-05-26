package me.klimek.collectio.api.controller;

import java.util.List;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import me.klimek.collectio.api.dto.CollectioRequest;
import me.klimek.collectio.domain.Collectio;
import me.klimek.collectio.repository.CollectioRepository;

@RestController
@RequestMapping("/api/collectios")
public class CollectioController {

    private final CollectioRepository collectioRepository;


    public CollectioController(CollectioRepository collectioRepository) {
        this.collectioRepository = collectioRepository;
    }


    @GetMapping
    public List<Collectio> getAll() {
        return collectioRepository.findAll();
    }

    @GetMapping("/{id}")
    public Collectio getCollectioById(@PathVariable Long id) {
        return collectioRepository.findById(id).orElseThrow(() ->
                new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Collectio not found with id: " + id
                ));
    }

    @PostMapping
    public Collectio create(@Valid @RequestBody CollectioRequest request) {
        Collectio collectio = new Collectio(request.name());
        return collectioRepository.save(collectio);
    }

    @PutMapping("/{id}")
    public Collectio update(@PathVariable Long id, @Valid @RequestBody CollectioRequest request) {
        Collectio collectio = getCollectioById(id);
        collectio.setName(request.name());
        return collectioRepository.save(collectio);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        collectioRepository.delete(getCollectioById(id));
    }

}
