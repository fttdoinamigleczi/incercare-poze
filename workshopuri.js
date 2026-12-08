const workshopDialog = document.getElementById('workshop-dialog');
const workshopDialogLayout = document.getElementById('workshop-dialog-layout');
const workshopPresenterProfile = document.getElementById('workshop-presenter-profile');
const workshopDialogTitle = document.getElementById('workshop-dialog-title');
const workshopDialogPresenter = document.getElementById('workshop-dialog-presenter');
const workshopDialogContent = document.getElementById('workshop-dialog-content');

document.querySelectorAll('.workshop-card').forEach(function (workshop) {
  const summary = workshop.querySelector('summary');
  const title = summary.querySelector('.workshop-title');
  const presenter = summary.querySelector('.workshop-presenter');

  summary.addEventListener('click', function (event) {
    event.preventDefault();
    const hasPresenterProfile = workshop.dataset.presenter === 'adelin';
    workshopDialogLayout.classList.toggle('workshop-dialog-layout--with-presenter', hasPresenterProfile);
    workshopPresenterProfile.hidden = !hasPresenterProfile;
    workshopDialogTitle.textContent = title.textContent;
    workshopDialogPresenter.textContent = presenter.textContent;
    workshopDialogContent.replaceChildren(
      ...Array.from(workshop.children)
        .filter(function (child) {
          return child !== summary;
        })
        .map(function (child) {
          return child.cloneNode(true);
        })
    );
    workshopDialog.showModal();
  });
});

document.getElementById('workshop-dialog-close').addEventListener('click', function () {
  workshopDialog.close();
});
