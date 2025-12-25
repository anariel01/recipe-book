import styles from "./EmptyRecipeList.module.css";
import AddIcon from "@mui/icons-material/Add";

export default function EmptyRecipeList() {
  return (
    <>
      <p className={styles.description}>Здесь пока пусто</p>
      <p className={styles.description}>
        Нажмите
        <AddIcon className="m-1 text-gray-400" size={20} />
        , чтобы добавить <br /> рецепт
      </p>
    </>
  );
}
