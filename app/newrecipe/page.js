"use client";

import styles from "./newrecipe.module.css";
import RecipeForm from "@/components/forms/RecipeForm";

export default function NewRecipe() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Новый рецепт</h1>
      <RecipeForm />
    </div>
  );
}
