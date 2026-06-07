package me.klimek.collectio.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import me.klimek.collectio.domain.AttributeDefinition;

public interface AttributeDefinitionRepository extends JpaRepository<AttributeDefinition, Long> {

    Optional<AttributeDefinition> findByKey(String key);

}
