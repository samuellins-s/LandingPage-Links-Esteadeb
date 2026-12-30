// Esconde sozinho o que já venceu: qualquer elemento com data-ate="AAAA-MM-DDTHH:MM:SS-03:00".
// Se todos os links de um grupo vencerem, o título do grupo some junto.
for (const item of document.querySelectorAll("[data-ate]")) {
  if (Date.now() > Date.parse(item.dataset.ate)) item.hidden = true;
}

for (const grupo of document.querySelectorAll(".grupo")) {
  if (!grupo.querySelector("li:not([hidden])")) grupo.hidden = true;
}
