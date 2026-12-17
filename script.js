(function () {
  var overlay = document.getElementById('door');
  var panel = document.getElementById('doorPanel');
  var openBtn = document.getElementById('doorOpen');
  if (!overlay || !panel) return;

  var opened = false;
  var dragging = false;
  var startX = 0;
  var currentDx = 0;

  function setTransform(dx) {
    panel.style.transform = 'translateX(' + dx + 'px)';
  }

  function openDoor() {
    if (opened) return;
    opened = true;
    overlay.classList.add('door-open');
    panel.classList.remove('dragging');
    overlay.classList.remove('door-peel');
    setTransform(-(window.innerWidth + 120));
    document.body.classList.remove('door-locked');
    overlay.setAttribute('aria-hidden', 'true');
    window.setTimeout(function () {
      overlay.style.display = 'none';
    }, 950);
  }

  openBtn.addEventListener('click', openDoor);

  document.addEventListener('keydown', function (e) {
    if (opened) return;
    if ((e.key === 'Escape' || e.key === 'Enter') && document.activeElement === panel) {
      openDoor();
    } else if (e.key === 'Escape') {
      openDoor();
    }
  });

  panel.addEventListener('pointerdown', function (e) {
    if (opened) return;
    dragging = true;
    startX = e.clientX - currentDx;
    panel.classList.add('dragging');
    if (panel.setPointerCapture) {
      try { panel.setPointerCapture(e.pointerId); } catch (err) {}
    }
  });

  panel.addEventListener('pointermove', function (e) {
    if (!dragging || opened) return;
    var dx = e.clientX - startX;
    if (dx > 0) dx = 0;
    currentDx = dx;
    setTransform(dx);
    overlay.classList.toggle('door-peel', dx < -60);
  });

  function endDrag() {
    if (!dragging || opened) return;
    dragging = false;
    panel.classList.remove('dragging');
    var threshold = -window.innerWidth * 0.28;
    if (currentDx <= threshold) {
      openDoor();
    } else {
      currentDx = 0;
      setTransform(0);
      overlay.classList.remove('door-peel');
    }
  }

  panel.addEventListener('pointerup', endDrag);
  panel.addEventListener('pointercancel', endDrag);
})();
