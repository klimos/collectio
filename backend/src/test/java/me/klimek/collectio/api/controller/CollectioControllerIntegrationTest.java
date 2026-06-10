package me.klimek.collectio.api.controller;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import com.jayway.jsonpath.JsonPath;

import me.klimek.collectio.domain.Collectio;
import me.klimek.collectio.domain.CollectioType;
import me.klimek.collectio.domain.Item;
import me.klimek.collectio.repository.CollectioRepository;
import me.klimek.collectio.repository.CollectioTypeRepository;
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
    private CollectioTypeRepository collectioTypeRepository;

    @Autowired
    private CollectioRepository collectioRepository;

    @Autowired
    private ItemRepository itemRepository;

    private CollectioType collectioType;


// ================================================================================================
// Setup and Teardown
// ================================================================================================

    @BeforeEach
    void setUp() {
        collectioType = collectioTypeRepository.findById(1L).orElseThrow();
    }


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
                new Collectio("First Collectio", collectioType));

        mockMvc.perform(get("/api/collectios/{id}", collectio.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value(collectio.getName()));
    }

    @Test
    void validateGetNonExistingCollectio() throws Exception {
        mockMvc.perform(get("/api/collectios/{id}", 0))
                .andExpect(status().isNotFound());
    }

    @Test
    void validateGetReturnsCollectioType() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Collectio With Type", collectioType));

        mockMvc.perform(get("/api/collectios/{id}", collectio.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.collectioType").exists())
                .andExpect(jsonPath("$.collectioType.name").value("Video Games"))
                .andExpect(jsonPath("$.collectioType.attributes").isArray())
                .andExpect(jsonPath("$.collectioType.attributes.length()").value(18));
    }

    @Test
    void validateGetReturnsItemCount() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Collectio With Items", collectioType));
        itemRepository.save(new Item("First Item", null, collectio));
        itemRepository.save(new Item("Second Item", null, collectio));
        itemRepository.save(new Item("Third Item", null, collectio));

        mockMvc.perform(get("/api/collectios/{id}", collectio.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.itemCount").value(3));
    }


// ================================================================================================
// Validate POST Methods
// ================================================================================================

    @Test
    void validateCreateCollectio() throws Exception {
        String requestBody = """
                {
                    "name": "Test Collectio",
                    "collectioTypeId": %d
                }
                """.formatted(collectioType.getId());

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
                    "name": "   ",
                    "collectioTypeId": %d
                }
                """.formatted(collectioType.getId());

        mockMvc.perform(post("/api/collectios")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value(ERR_BLANK_NAME));
    }

    @Test
    void validateCreateCollectioWithNonExistingType() throws Exception {
        String requestBody = """
                {
                    "name": "Test Collectio",
                    "collectioTypeId": 0
                }
                """;

        mockMvc.perform(post("/api/collectios")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isNotFound());
    }


// ================================================================================================
// Validate PUT Methods
// ================================================================================================

    @Test
    void validateUpdateCollectio() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Old Name", collectioType));

        String requestBody = """
                {
                    "name": "New Name",
                    "collectioTypeId": %d
                }
                """.formatted(collectioType.getId());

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
                new Collectio("Old Name", collectioType));

        String requestBody = """
                {
                    "name": "   ",
                    "collectioTypeId": %d
                }
                """.formatted(collectioType.getId());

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
    void validateUpdateCollectioWithNonExistingType() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Old Name", collectioType));

        String requestBody = """
                {
                    "name": "New Name",
                    "collectioTypeId": 0
                }
                """;

        mockMvc.perform(put("/api/collectios/{id}", collectio.getId())
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isNotFound());

        collectio = collectioRepository.findById(collectio.getId()).orElseThrow();

        assertThat(collectio.getName()).isEqualTo("Old Name");
        assertThat(collectio.getCollectioType().getId()).isEqualTo(collectioType.getId());
    }

    @Test
    void validateUpdateNonExistingCollectio() throws Exception {
        String requestBody = """
                {
                    "name": "Updated Name",
                    "collectioTypeId": %d
                }
                """.formatted(collectioType.getId());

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
                new Collectio("To Be Deleted", collectioType));

        mockMvc.perform(delete("/api/collectios/{id}", collectio.getId()))
                .andExpect(status().isOk());

        assertThat(collectioRepository.findById(collectio.getId())).isEmpty();
    }

    @Test
    void validateDeleteCollectioWithItems() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("To Be Deleted", collectioType));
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
