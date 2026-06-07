package me.klimek.collectio.domain;

import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;

@Entity
@Table(name = "collectio_types")
public class CollectioType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    @JsonIgnore
    @OneToMany(mappedBy = "collectioType", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<CollectioTypeAttribute> collectioTypeAttributes = new ArrayList<>();


    public CollectioType() {
    }

    public CollectioType(String name) {
        this.name = name;
    }


    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public List<CollectioTypeAttribute> getCollectioTypeAttributes() {
        return collectioTypeAttributes;
    }

}
