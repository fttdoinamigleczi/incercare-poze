const teamMembers = [
  { name: 'Alexandra Popescu', image: 'images/meet the team/apop.jpeg' },
  { name: 'Alexandra Palea', image: 'images/meet the team/ap.jpeg' },
  { name: 'Anastasia Nicolae', image: 'images/meet the team/an.jpeg' },
  { name: 'Alexia Lupu', image: 'images/meet the team/al.jpeg' },
  { name: 'Andrei Dita', image: 'images/meet the team/ad.jpeg' },
  { name: 'Rares Stamatie', image: 'images/meet the team/rs.jpeg' },
  { name: 'Rebeca Marin', image: 'images/meet the team/rm.jpg' },
  { name: 'Marta Todeci', image: 'images/meet the team/mt.jpeg' },
  { name: 'Gabriela Mititelu', image: 'images/meet the team/gm.jpeg' },
  { name: 'Stefania Constantin', image: 'images/meet the team/sc.jpeg' },
  { name: 'Daria Ghitulescu', image: 'images/meet the team/dg.jpeg' },
  { name: 'Teodora Zernic', image: 'images/meet the team/tz.jpg' },
  { name: 'Eduard Ignat', image: 'images/meet the team/ei.jpeg' },
  { name: 'Calin Ruiu', image: 'images/meet the team/cr.jpeg' }
];

const teamMembersContainer = document.getElementById('team-members');

teamMembers.forEach(function (member) {
  const card = document.createElement('article');
  card.className = 'team-member-card team-member-card--face-focused';

  const image = document.createElement('img');
  image.className = 'team-member-photo';
  image.src = member.image;
  image.alt = `Fotografie cu ${member.name}`;
  image.loading = 'lazy';
  card.appendChild(image);

  const info = document.createElement('div');
  info.className = 'team-member-info';

  const name = document.createElement('h3');
  name.textContent = member.name;
  info.appendChild(name);

  card.appendChild(info);
  teamMembersContainer.appendChild(card);
});
