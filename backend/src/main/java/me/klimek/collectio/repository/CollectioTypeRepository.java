package me.klimek.collectio.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import me.klimek.collectio.domain.CollectioType;

public interface CollectioTypeRepository extends JpaRepository<CollectioType, Long> {

    Optional<CollectioType> findByName(String name);

}
