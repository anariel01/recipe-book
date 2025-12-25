import React from "react";
import RecipeList from "@/components/recipelist/RecipeList";

const Home = () => {
  return (
    <div className="max-w-[1000px] mx-auto">
      <h1
        className="
      mt-[70px] 
      mb-10
      text-center
       text-black 
       text-[22px] 
       font-semibold 
       leading-normal"
      >
        Мои рецепты
      </h1>
      <div className="mb-[50px]">
        <RecipeList />
      </div>
    </div>
  );
};

export default Home;
