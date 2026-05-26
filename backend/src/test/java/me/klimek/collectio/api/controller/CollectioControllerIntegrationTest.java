package me.klimek.collectio.api.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import com.jayway.jsonpath.JsonPath;

import me.klimek.collectio.domain.Collectio;
import me.klimek.collectio.domain.Item;
import me.klimek.collectio.repository.CollectioRepository;
import me.klimek.collectio.repository.ItemRepository;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
public class CollectioControllerIntegrationTest {

    private static final String ERR_BLANK_NAME = "Collection name cannot be empty";

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private CollectioRepository collectioRepository;

    @Autowired
    private ItemRepository itemRepository;


// ================================================================================================
// Validate GET Methods
// ================================================================================================

    @Test
    void validateGetCollectios() throws Exception {
        mockMvc.perform(get("/api/collectios"))
                .andExpect(status().isOk());
    }

    @Test
    void validateGetExistingCollectio() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("First Collectio"));

        mockMvc.perform(get("/api/collectios/{id}", collectio.getId()))
                .andExpect(status().isOk());
    }

    @Test
    void validateGetNonExistingCollectio() throws Exception {
        mockMvc.perform(get("/api/collectios/{id}", 0))
                .andExpect(status().isNotFound());
    }


// ================================================================================================
// Validate POST Methods
// ================================================================================================

    @Test
    void validateCreateCollectio() throws Exception {
        String requestBody = """
                {
                    "name": "Test Collectio"
                }
                """;

        MvcResult result = mockMvc.perform(post("/api/collectios")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").exists())
                .andExpect(jsonPath("$.name").value("Test Collectio"))
                .andReturn();

        int id = JsonPath.read(result.getResponse().getContentAsString(), "$.id");
        Collectio collectio = collectioRepository.findById(Long.valueOf(id)).orElseThrow();

        assertThat(collectio.getName()).isEqualTo("Test Collectio");
    }

    @Test
    void validateCreateCollectioWithInvalidData() throws Exception {
        String requestBody = """
                {
                    "name": "   "
                }
                """;

        mockMvc.perform(post("/api/collectios")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value(ERR_BLANK_NAME));
    }


// ================================================================================================
// Validate PUT Methods
// ================================================================================================

    @Test
    void validateUpdateCollectio() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Old Name"));

        String requestBody = """
                {
                    "name": "New Name"
                }
                """;

        mockMvc.perform(put("/api/collectios/{id}", collectio.getId())
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("New Name"));

        collectio = collectioRepository.findById(collectio.getId()).orElseThrow();

        assertThat(collectio.getName()).isEqualTo("New Name");
    }

    @Test
    void validateUpdateCollectioWithInvalidData() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Old Name"));

        String requestBody = """
                {
                    "name": "   "
                }
                """;

        mockMvc.perform(put("/api/collectios/{id}", collectio.getId())
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value(ERR_BLANK_NAME))
                .andReturn();

        collectio = collectioRepository.findById(collectio.getId()).orElseThrow();

        assertThat(collectio.getName()).isEqualTo("Old Name");
    }


    @Test
    void validateUpdateNonExistingCollectio() throws Exception {
        String requestBody = """
                {
                    "name": "Updated Name"
                }
                """;

        mockMvc.perform(put("/api/collectios/{id}", 0)
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isNotFound());
    }


// ================================================================================================
// Validate DELETE Methods
// ================================================================================================

    @Test
    void validateDeleteEmptyCollectio() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("To Be Deleted"));

        mockMvc.perform(delete("/api/collectios/{id}", collectio.getId()))
                .andExpect(status().isOk());

        assertThat(collectioRepository.findById(collectio.getId())).isEmpty();
    }

    @Test
    void validateDeleteCollectioWithItems() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("To Be Deleted"));
        Item item = itemRepository.save(
                new Item("First Item", null, collectio));

        mockMvc.perform(delete("/api/collectios/{id}", collectio.getId()))
                .andExpect(status().isOk());

        assertThat(collectioRepository.findById(collectio.getId())).isEmpty();
        assertThat(itemRepository.findById(item.getId())).isEmpty();
    }

    @Test
    void validateDeleteNonExistingCollectio() throws Exception {
        mockMvc.perform(delete("/api/collectios/{id}", 0))
                .andExpect(status().isNotFound());
    }

}
