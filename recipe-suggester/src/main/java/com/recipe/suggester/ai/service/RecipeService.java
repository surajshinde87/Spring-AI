package com.recipe.suggester.ai.service;  

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.prompt.PromptTemplate;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class RecipeService {

    private final ChatClient chatClient;

    public RecipeService(ChatClient.Builder chatClientBuilder) {
        this.chatClient = chatClientBuilder.build();
    }

    public String suggestRecipe(String ingredients) {
        // Prompt template for structured recipe output
        PromptTemplate promptTemplate = new PromptTemplate("""
            You are a helpful chef. Suggest a simple recipe using these ingredients: {ingredients}.
            Respond in this format:
            Title: [Recipe Name]
            Ingredients: [List with quantities if possible]
            Steps: [Numbered list of 4-6 steps]
            Keep it under 300 words.
            """);

        // Build prompt with variables
        var prompt = promptTemplate.create(Map.of("ingredients", ingredients));

        // Call Ollama via Spring AI - returns ChatClientResponse
        var response = chatClient.prompt(prompt).call();

        return response.content();
    }
}