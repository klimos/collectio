package me.klimek.collectio.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import me.klimek.collectio.domain.Item;

public interface ItemRepository extends JpaRepository<Item, Long> {

    List<Item> findByCollectioId(Long collectioId);

    int countByCollectioId(Long collectioId);

}
