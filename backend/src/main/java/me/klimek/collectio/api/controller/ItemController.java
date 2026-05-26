package me.klimek.collectio.api.controller;

import java.util.List;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import me.klimek.collectio.api.dto.ItemRequest;
import me.klimek.collectio.domain.Collectio;
import me.klimek.collectio.domain.Item;
import me.klimek.collectio.repository.CollectioRepository;
import me.klimek.collectio.repository.ItemRepository;

@RestController
@RequestMapping("/api/items")
public class ItemController {

    private final ItemRepository itemRepository;
    private final CollectioRepository collectioRepository;


    public ItemController(ItemRepository itemRepository, CollectioRepository collectioRepository) {
        this.itemRepository = itemRepository;
        this.collectioRepository = collectioRepository;
    }


    @GetMapping
    public List<Item> getItems(@RequestParam(required = false) Long collectioId) {
        if (collectioId != null) {
            return itemRepository.findByCollectioId(collectioId);
        }

        return itemRepository.findAll();
    }

    @GetMapping("/{id}")
    public Item getItemById(@PathVariable Long id) {
        return itemRepository.findById(id).orElseThrow(() ->
                new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Item not found with id: " + id
                ));
    }

    @PostMapping
    public Item create(@Valid @RequestBody ItemRequest request) {
        Collectio collectio = collectioRepository.findById(request.collectioId()).orElseThrow(() ->
                new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Collectio not found with id: " + request.collectioId()
                ));

        Item item = new Item(request.name(), request.description(), collectio);

        return itemRepository.save(item);
    }

    @PutMapping("/{id}")
    public Item update(@PathVariable Long id, @Valid @RequestBody ItemRequest request) {
        Item item = getItemById(id);

        Collectio collectio = collectioRepository.findById(request.collectioId()).orElseThrow(() ->
                new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Collectio not found with id: " + request.collectioId()
                ));

        item.setName(request.name());
        item.setDescription(request.description());
        item.setCollectio(collectio);

        return itemRepository.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        itemRepository.delete(getItemById(id));
    }

}
