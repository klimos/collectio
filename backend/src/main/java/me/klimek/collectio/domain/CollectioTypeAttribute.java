package me.klimek.collectio.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "collectio_type_attributes")
public class CollectioTypeAttribute {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ManyToOne(optional = false)
    @JoinColumn(name = "collectio_type_id")
    private CollectioType collectioType;

    @ManyToOne(optional = false)
    @JoinColumn(name = "attribute_definition_id")
    private AttributeDefinition attributeDefinition;

    @Column(nullable = false)
    private boolean required;

    @Column(name = "display_order", nullable = false)
    private int displayOrder;

    // Per-type label override — null means fall back to attributeDefinition default label
    @Column
    private String label;


    public CollectioTypeAttribute() {
    }


    public Long getId() {
        return id;
    }

    public CollectioType getCollectioType() {
        return collectioType;
    }

    public AttributeDefinition getAttributeDefinition() {
        return attributeDefinition;
    }

    public boolean isRequired() {
        return required;
    }

    public int getDisplayOrder() {
        return displayOrder;
    }

    public String getLabel() {
        return label;
    }

    // Returns the effective label: type-specific override if set, otherwise the default definition
    public String getEffectiveLabel() {
        return label != null ? label : attributeDefinition.getLabel();
    }

}
