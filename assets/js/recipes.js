// Filters the list on recipes.html by name or ingredient. Without it, the full list still shows.
(function () {
  var box = document.querySelector('.find');
  var input = document.getElementById('find');
  var found = document.getElementById('found');
  var plates = document.querySelector('.plates');
  var sections = document.querySelectorAll('.index section');

  // Lower case, with accents removed, so "jalapeno" finds "jalapeño".
  function plain(text) {
    return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function filter() {
    var words = plain(input.value).split(/\s+/).filter(Boolean);
    var count = 0;
    sections.forEach(function (section) {
      var shown = 0;
      section.querySelectorAll('li').forEach(function (item) {
        var text = plain(item.dataset.words);
        item.hidden = !words.every(function (word) { return text.includes(word); });
        if (!item.hidden) shown++;
      });
      section.hidden = !shown;
      count += shown;
    });
    plates.hidden = words.length > 0;
    found.textContent = !words.length ? '' : !count ? 'No recipes match. Try a single ingredient.' : count === 1 ? '1 recipe' : count + ' recipes';
  }

  box.hidden = false;
  input.addEventListener('input', filter);
  filter();
})();
