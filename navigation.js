document.querySelectorAll('.nav-menu-toggle').forEach(function (button) {
  const navigation = document.getElementById(button.getAttribute('aria-controls'));

  function setExpanded(expanded) {
    button.setAttribute('aria-expanded', String(expanded));
    button.setAttribute('aria-label', expanded ? 'Închide meniul' : 'Deschide meniul');
    navigation.classList.toggle('is-open', expanded);
  }

  button.addEventListener('click', function () {
    setExpanded(button.getAttribute('aria-expanded') !== 'true');
  });

  navigation.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      setExpanded(false);
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setExpanded(false);
      button.focus();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) setExpanded(false);
  });
});
