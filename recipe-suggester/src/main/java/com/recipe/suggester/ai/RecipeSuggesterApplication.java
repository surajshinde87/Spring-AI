package com.recipe.suggester.ai;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class RecipeSuggesterApplication {

	public static void main(String[] args) {
		SpringApplication.run(RecipeSuggesterApplication.class, args);
		System.out.println("Recipe Suggester Application Started!");
	}

}
