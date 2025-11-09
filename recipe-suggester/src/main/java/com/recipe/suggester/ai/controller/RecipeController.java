package com.recipe.suggester.ai.controller;

import com.recipe.suggester.ai.service.RecipeService;  
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recipe")
@CrossOrigin(origins = "*") 
public class RecipeController {

    private final RecipeService recipeService;

    public RecipeController(RecipeService recipeService) {
        this.recipeService = recipeService;
    }

    @PostMapping("/suggest")
    public ResponseEntity<String> suggest(@RequestBody IngredientRequest request) {
        if (request.ingredients() == null || request.ingredients().isEmpty()) {
            return ResponseEntity.badRequest().body("Ingredients list cannot be empty!");
        }
        String ingredients = String.join(", ", request.ingredients());
        String recipe = recipeService.suggestRecipe(ingredients);
        return ResponseEntity.ok(recipe);
    }

    @GetMapping("/suggest")
    public ResponseEntity<String> suggestFromQuery(@RequestParam String ingredients) {
        if (ingredients == null || ingredients.trim().isEmpty()) {
            return ResponseEntity.badRequest().body("Ingredients parameter is required!");
        }
        String recipe = recipeService.suggestRecipe(ingredients);
        return ResponseEntity.ok(recipe);
    }

    // Simple record DTO for POST requests 
    public record IngredientRequest(List<String> ingredients) {}
}