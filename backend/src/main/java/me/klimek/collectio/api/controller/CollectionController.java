package me.klimek.collectio.api.controller;

import me.klimek.collectio.domain.Collection;
import me.klimek.collectio.repository.CollectionRepository;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/collections")
public class CollectionController {

    private final CollectionRepository collectionRepository;


    public CollectionController(CollectionRepository collectionRepository) {
        this.collectionRepository = collectionRepository;
    }


    @GetMapping
    public List<Collection> getAll() {
        return collectionRepository.findAll();
    }

    @GetMapping("/{id}")
    public Collection getCollectionById(@PathVariable Long id) {
        return collectionRepository.findById(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Collection not found with id: " + id
                        ));
    }

    @PostMapping
    public Collection create(@RequestBody Collection collection) {
        return collectionRepository.save(collection);
    }

}
