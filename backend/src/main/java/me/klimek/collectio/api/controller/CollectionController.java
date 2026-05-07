package me.klimek.collectio.api.controller;

import me.klimek.collectio.domain.Collection;
import me.klimek.collectio.repository.CollectionRepository;

import java.util.List;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/collections")
public class CollectionController {

    private final CollectionRepository collectionRepository;


    public CollectionController(CollectionRepository collectionRepository) {
        this.collectionRepository = collectionRepository;
    }


    @PostMapping
    public Collection create(@RequestBody Collection collection) {
        return collectionRepository.save(collection);
    }

    @GetMapping
    public List<Collection> getAll() {
        return collectionRepository.findAll();
    }

}
