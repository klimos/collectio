package me.klimek.collectio.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import me.klimek.collectio.domain.ItemAttribute;

public interface ItemAttributeRepository extends JpaRepository<ItemAttribute, Long> {

    List<ItemAttribute> findByItemId(Long itemId);

}
