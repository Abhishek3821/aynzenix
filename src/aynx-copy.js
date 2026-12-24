const panels = [...document.querySelectorAll('.ac-plan')];
const toggles = panels.map(panel => panel.querySelector('.ac-plan-toggle'));
const hover = matchMedia('(hover: hover) and (pointer: fine)');
function selectPlan(index, focus = false) {
  panels.forEach((panel, i) => {
    const active = index === i;
    panel.classList.toggle('is-active', active);
    toggles[i].setAttribute('aria-expanded', String(active));
    panel.querySelector('.ac-plan-content').inert = !active;
  });
  if (focus) toggles[index].focus({ preventScroll: true });
}
panels.forEach((panel, index) => {
  toggles[index].setAttribute('aria-label', `Show ${toggles[index].textContent.trim()} growth plan`);
  toggles[index].addEventListener('click', () => selectPlan(index));
  panel.addEventListener('pointerenter', event => {
    if (hover.matches && event.pointerType === 'mouse') selectPlan(index);
  });
  toggles[index].addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % panels.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + panels.length) % panels.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = panels.length - 1;
    else return;
    event.preventDefault();
    selectPlan(next, true);
  });
});
