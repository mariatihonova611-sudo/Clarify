document.querySelector('form').onsubmit = function (event) {

  let form = event.target;

  let agreeLabel = document.querySelector('label[for="agree"]');
  if (!form['agree'].checked) {
    agreeLabel.style.color = 'red';
    agreeLabel.style.fontWeight = 'bold';
    return; 
  } else {
    agreeLabel.style.color = null;
    agreeLabel.style.fontWeight = null;
  }

  if (form['type'].value == 'Reviews') massage += "Відгук";
  else if (form['type'].value == 'Pobaj') massage += "Побажання";
  else if (form['type'].value == 'Idea') massage += "Ідея";
  else if (form['type'].value == 'Scar') massage += "Скарга";


  fetch(form.action, {
    method: 'POST',
    body: new FormData(form),
    headers: { 'Accept': 'application/json' }
  });

  form.reset();

};