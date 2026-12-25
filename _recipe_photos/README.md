# Photos waiting for recipes

GitHub Pages skips folders that start with an underscore, so nothing here shows on the site.
File names are guesses from the photos. Rename them if they are wrong.

| Photo | Original | Recipe |
|---|---|---|

## To add one

1. Copy an existing recipe page, such as `recipes_tomato_soup.html`, to `recipes_<name>.html` and fill in the recipe.
2. Crop the photo to a square, about 900 px, and save it as `images/web/recipes_<name>.webp`. Save a 160 px copy as `images/web/recipes_<name>-small.webp`.
3. In `recipes.html`, add the recipe to its section in `.index`, with the small photo after its name (`data-words` is the title and ingredients, used by search). Update the recipe count in the meta description if it has one.
4. Delete the photo here and its row above.
