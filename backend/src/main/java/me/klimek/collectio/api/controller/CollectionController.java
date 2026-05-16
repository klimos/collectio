package me.klimek.collectio.api.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import me.klimek.collectio.api.dto.CollectionRequest;
import me.klimek.collectio.domain.Collection;
import me.klimek.collectio.repository.CollectionRepository;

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
        return collectionRepository.findById(id).orElseThrow(() ->
                new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Collection not found with id: " + id
                ));
    }

    @PostMapping
    public Collection create(@RequestBody CollectionRequest request) {
        Collection collection = new Collection(request.name());
        return collectionRepository.save(collection);
    }

    @PutMapping("/{id}")
    public Collection update(@PathVariable Long id, @RequestBody CollectionRequest request) {
        Collection collection = getCollectionById(id);
        collection.setName(request.name());
        return collectionRepository.save(collection);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        collectionRepository.delete(getCollectionById(id));
    }

}
