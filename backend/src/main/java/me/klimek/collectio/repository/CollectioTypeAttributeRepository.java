package me.klimek.collectio.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import me.klimek.collectio.domain.CollectioTypeAttribute;
import me.klimek.collectio.domain.CollectioType;
import me.klimek.collectio.domain.AttributeDefinition;

public interface CollectioTypeAttributeRepository extends JpaRepository<CollectioTypeAttribute, Long> {

    Optional<CollectioTypeAttribute> findByCollectioTypeAndAttributeDefinition(
            CollectioType collectioType,
            AttributeDefinition attributeDefinition
    );

}
