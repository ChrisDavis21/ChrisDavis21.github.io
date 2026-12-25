# Photos waiting for recipes

GitHub Pages skips folders that start with an underscore, so nothing here shows on the site.
File names are guesses from the photos. Rename them if they are wrong.

| Photo | Original | Recipe |
|---|---|---|
| braised_meat_sweet_potato_mash.webp | IMG_7019 | needed |
| chicken_mac_and_cheese.webp | IMG_5993 | needed |
| biscuits.webp | IMG_5688 | needed |
| grilled_chicken_couscous.webp | IMG_5654 | needed |
| portuguese_custard_tarts.webp | IMG_5640 | needed |
| pork_pineapple_tacos.webp | IMG_5519 | needed |
| cinnamon_muffins.webp | IMG_5500 | needed |
| steak_salad_with_peanuts.webp | IMG_5494 | needed |

## To add one

1. Copy an existing recipe page, such as `recipes_tomato_soup.html`, to `recipes_<name>.html` and fill in the recipe.
2. Crop the photo to a square, about 900 px, and save it as `images/web/recipes_<name>.webp`.
3. In `recipes.html`, add the recipe to `.plates` and to its section in `.index` (`data-words` is the title and ingredients, used by search). Update the recipe count in the meta description if it has one.
4. Delete the photo here and its row above.
