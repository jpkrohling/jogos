const track = document.querySelector(".track");
const vehicle = document.querySelector(".vehicle");
const obstacle = document.querySelector(".obstacle");
const controls = document.querySelector("#controls");
const action = document.querySelector("#action");
const bolts = document.querySelector("#bolts");
const crossings = [1900, 4000];
let jumpStart;
let raceTime;

function jump() {
  if (controls.hidden || jumpStart !== null || raceTime >= crossings.at(-1)) return;
  jumpStart = raceTime;
}

document.querySelector("#jump").onclick = jump;
document.addEventListener("keydown", event => {
  if (event.code !== "Space" || controls.hidden || dialog.open) return;
  event.preventDefault();
  if (!event.repeat) jump();
});

function race(done) {
  let previous = performance.now();
  let pass = 0;
  let hit = false;
  raceTime = 0;
  jumpStart = null;
  controls.hidden = false;
  track.classList.add("racing");
  action.textContent = "Hol die Blitze!";

  function frame(now) {
    if (!dialog.open && !document.hidden) {
      raceTime += Math.min(60, now - previous);
    }
    previous = now;

    const progress = jumpStart === null ? 0 : (raceTime - jumpStart) / 1150;
    const height = Math.max(0, 4 * progress * (1 - progress));
    vehicle.style.transform = `translateY(${-height * track.clientHeight * 0.32}px) rotate(${height * (progress - 0.55) * 55}deg)`;

    const untilBox = crossings[pass] - raceTime;
    obstacle.style.transform = `translateX(${26 + untilBox * 0.052}vw)`;
    if (!hit && untilBox <= 0) {
      hit = true;
      if (jumpStart !== null && crossings[pass] - jumpStart <= 1100) {
        bolts.textContent = Number(bolts.textContent) + 1;
        obstacle.classList.add("collected");
        track.classList.add("turbo");
        action.textContent = "Turbo! +1";
      } else {
        obstacle.classList.add("crash");
        action.textContent = "Krach!";
      }
    } else if (!hit && untilBox < 980) {
      const cue = jumpStart === null ? "Jetzt springen!" : "Hopp!";
      if (action.textContent !== cue) action.textContent = cue;
    }

    if (progress >= 1) jumpStart = null;
    if (untilBox < -850 && (pass === 0 || jumpStart === null)) {
      obstacle.style.transform = "";
      obstacle.classList.remove("collected", "crash");
      track.classList.remove("turbo");
      hit = false;
      pass++;
      if (pass === crossings.length) {
        controls.hidden = true;
        track.classList.remove("racing");
        vehicle.style.transform = "";
        done();
        return;
      }
      action.textContent = "Noch ein Blitz!";
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
