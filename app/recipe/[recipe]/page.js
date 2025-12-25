"use client";
import styles from "./recipe.module.css";
import classNames from "classnames";

import Image from "next/image";
import Link from "next/link";
import EditIcon from "@mui/icons-material/Edit";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { useParams } from "next/navigation";
import { deleteRecipe, getRecipeById } from "@/helpers/saveRecipe";
import { dictionary } from "@/helpers/dictionary";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ExampleClientComponent() {
  const params = useParams();
  const router = useRouter();

  const recipe = getRecipeById(params.recipe);

  if (!recipe) {
    return (
      <>
        <h1 className={styles.title}>Подождите, идет загрузка ... </h1>
      </>
    );
  }

  const ingredients = recipe.ingredients
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  function onDelete() {
    if (!confirm("Удалить рецепт?")) return;
    deleteRecipe(params.recipe);
    router.push(`/home`);
  }

  return (
    <>
      <div className="m-5 flex flex-col items-center">
        <div className="box-border h-auto rounded-[15px] bg-[#F6F6F6] shadow-[0_4px_4px_rgba(0,0,0,0.25)] text-[#424242] p-5">
          <h1
            className="
        m-2 
        text-center
         text-black 
         text-[22px] 
         font-semibold 
         leading-normal"
          >
            {recipe.name}
          </h1>
          <div className="relative w-full aspect-4/3 mb-2">
            <Image
              src="/images/4-26-768x576.jpg"
              fill
              className="object-cover rounded-[15px]"
              alt="photo"
            />
          </div>

          <div className={styles.category_time_wrapper}>
            <Link
              href={`/categories/${recipe.category}`}
              className={classNames(styles.p, styles.category)}
            >
              Категория:{" "}
              <span className={styles.span}>
                {dictionary.get(recipe.category)}
              </span>
            </Link>

            <p className={classNames(styles.p, styles.time)}>
              Время приготовления: {recipe.time}
            </p>
          </div>

          <ul className={classNames(styles.p, styles.ingredients)}>
            Ингредиенты:{" "}
            {ingredients.map((ingredient) => {
              return (
                <li key={ingredient} className={styles.li}>
                  {ingredient}
                </li>
              );
            })}
          </ul>
          <p className={classNames(styles.p, styles.description)}>
            {recipe.description}
          </p>
          <div className={styles.edit_delete_wrapper}>
            <Link
              href={`/recipe/${recipe.id}/editrecipeform`}
              className={styles.edit}
            >
              <EditIcon className="text-[rgba(93,107,96,0.5)]" />

              {/* <Svg
                icon="EditPen"
                style={{
                  color: "rgba(93, 107, 96, 0.5)",
                }}
              /> */}
            </Link>
            <button
              onClick={() => {
                onDelete();
              }}
              className={styles.delete}
            >
              <DeleteForeverIcon className="text-[rgba(93,107,96,0.5)]" />
              {/* <Svg
                icon="TrashCan"
                style={{
                  color: "rgba(93, 107, 96, 0.5)",
                }}
              /> */}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
