package me.klimek.collectio.api.controller;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;

import me.klimek.collectio.domain.CollectioType;
import me.klimek.collectio.repository.CollectioTypeRepository;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
public class CollectioTypeControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private CollectioTypeRepository collectioTypeRepository;

    private CollectioType collectioType;


// ================================================================================================
// Setup and Teardown
// ================================================================================================

    @BeforeEach
    void setUp() {
        collectioType = collectioTypeRepository.findByName("Video Games").orElseThrow();
    }


// ================================================================================================
// Validate GET methods
// ================================================================================================

    @Test
    void validateGetAllCollectioTypes() throws Exception {
        mockMvc.perform(get("/api/collectio-types"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Video Games"))
                .andExpect(jsonPath("$[0].attributes").isArray())
                .andExpect(jsonPath("$[0].attributes.length()").value(18));
    }

    @Test
    void validateGetExistingCollectioType() throws Exception {
        mockMvc.perform(get("/api/collectio-types/{id}", collectioType.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Video Games"))
                .andExpect(jsonPath("$.attributes").isArray())
                .andExpect(jsonPath("$.attributes.length()").value(18))
                .andExpect(jsonPath("$.attributes[0].key").value("franchise"))
                .andExpect(jsonPath("$.attributes[0].displayOrder").value(1))
                .andExpect(jsonPath("$.attributes[17].key").value("notes"))
                .andExpect(jsonPath("$.attributes[17].displayOrder").value(18));
    }

    @Test
    void validateGetNonExistingCollectioType() throws Exception {
        mockMvc.perform(get("/api/collectio-types/{id}", 0))
                .andExpect(status().isNotFound());
    }

    @Test
    void validateEffectiveLabelOverride() throws Exception {
        mockMvc.perform(get("/api/collectio-types/{id}", collectioType.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.attributes[?(@.key == 'identifier')].effectiveLabel")
                        .value("SKU / EAN"))
                .andExpect(jsonPath("$.attributes[?(@.key == 'genre')].effectiveLabel")
                        .value("Genre"));
    }

}
