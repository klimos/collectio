package me.klimek.collectio.api.controller;

import java.util.List;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import me.klimek.collectio.api.dto.AttributeDefinitionResponse;
import me.klimek.collectio.api.dto.CollectioRequest;
import me.klimek.collectio.api.dto.CollectioResponse;
import me.klimek.collectio.api.dto.CollectioTypeResponse;
import me.klimek.collectio.domain.Collectio;
import me.klimek.collectio.domain.CollectioType;
import me.klimek.collectio.repository.CollectioRepository;
import me.klimek.collectio.repository.CollectioTypeRepository;
import me.klimek.collectio.repository.ItemRepository;

@RestController
@RequestMapping("/api/collectios")
public class CollectioController {

    private final CollectioRepository collectioRepository;
    private final CollectioTypeRepository collectioTypeRepository;
    private final ItemRepository itemRepository;

    public CollectioController(CollectioRepository collectioRepository,
            CollectioTypeRepository collectioTypeRepository,
            ItemRepository itemRepository) {
        this.collectioRepository = collectioRepository;
        this.collectioTypeRepository = collectioTypeRepository;
        this.itemRepository = itemRepository;
    }


    @GetMapping
    public List<CollectioResponse> getAll() {
        return collectioRepository.findAll().stream().map(this::toResponse).toList();
    }

    @GetMapping("/{id}")
    public CollectioResponse getCollectioById(@PathVariable Long id) {
        return toResponse(collectioRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Collectio not found with id: " + id
                )));
    }

    @PostMapping
    public CollectioResponse create(@Valid @RequestBody CollectioRequest request) {
        CollectioType collectioType = collectioTypeRepository.findById(request.collectioTypeId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Collectio type not found with id: " + request.collectioTypeId()
                ));

        Collectio collectio = new Collectio(request.name(), collectioType);

        return toResponse(collectioRepository.save(collectio));
    }

    @PutMapping("/{id}")
    public CollectioResponse update(@PathVariable Long id, @Valid @RequestBody CollectioRequest request) {
        Collectio collectio = findCollectioById(id);
        collectio.setName(request.name());

        CollectioType collectioType = collectioTypeRepository.findById(request.collectioTypeId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Collectio type not found with id: " + request.collectioTypeId()
                ));

        collectio.setCollectioType(collectioType);

        return toResponse(collectioRepository.save(collectio));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        collectioRepository.delete(findCollectioById(id));
    }


    private CollectioResponse toResponse(Collectio collectio) {
        CollectioTypeResponse collectioType = collectioTypeRepository
                .findById(collectio.getCollectioType().getId())
                .map(type -> {
                    List<AttributeDefinitionResponse> attributes = type.getCollectioTypeAttributes()
                            .stream()
                            .sorted((a, b) -> Integer.compare(a.getDisplayOrder(), b.getDisplayOrder()))
                            .map(attr -> new AttributeDefinitionResponse(
                                    attr.getAttributeDefinition().getId(),
                                    attr.getAttributeDefinition().getKey(),
                                    attr.getEffectiveLabel(),
                                    attr.getAttributeDefinition().getDescription(),
                                    attr.isRequired(),
                                    attr.getDisplayOrder()
                            ))
                            .toList();
                    return new CollectioTypeResponse(type.getId(), type.getName(), attributes);
                })
                .orElseThrow();

        int itemCount = itemRepository.countByCollectioId(collectio.getId());

        return new CollectioResponse(
                collectio.getId(),
                collectio.getName(),
                collectioType,
                itemCount
        );
    }

    private Collectio findCollectioById(Long id) {
        return collectioRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Collectio not found with id: " + id
                ));
    }

}
