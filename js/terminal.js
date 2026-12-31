const bootScreen = document.getElementById('boot-screen');
console.log("SENTRY BOOT: Script loaded", bootScreen);
const bootLog = document.getElementById('boot-log');
const bootProgress = document.getElementById('boot-progress');
const skipBoot = document.getElementById('skip-boot');

const lines = [
  '>> Establishing secure connection...',
  '>> Loading operator profile...',
  '>> Mounting QA experience database...',
  '>> Calibrating portfolio interface...',
  '>> SENTRY COMMAND ONLINE.'
];

let index = 0;
console.log("BOOT: Starting with index", index);
let bootTimer;

function finishBoot() {
  console.log("BOOT: finishBoot was called");
console.trace();
  if (!bootScreen || bootScreen.classList.contains('done')) return;
console.log("SENTRY BOOT: Initialization finished");
  bootScreen.classList.add('done');

  if (bootTimer) {
    clearInterval(bootTimer);
  }
}

if (bootScreen && bootLog && bootProgress) console.log("SENTRY BOOT: Initialization started"); {
  bootTimer = setInterval(() => {
    if (index < lines.length) {
      const line = document.createElement('div');
      line.textContent = lines[index];

      bootLog.appendChild(line);

      index++;
      bootProgress.style.width =
        `${(index / lines.length) * 100}%`;
    } else {
      clearInterval(bootTimer);
      bootTimer = null;

      setTimeout(finishBoot, 450);
    }
  }, 430);

  skipBoot?.addEventListener('click', finishBoot);

 // if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
 //   finishBoot();
 // }
}
