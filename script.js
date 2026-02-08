const buttons = document.querySelectorAll(".drum-pad");
const display = document.getElementById("display");

const drum_name = {
  Q: "Heater 1",
  W: "Heater 2",
  E: "Heater 3",
  A: "Heater 4",
  S: "Clap",
  D: "Open-HH",
  Z: "Kick-n'-Hat",
  X: "Kick",
  C: "Closed-HH",
};

const Play = (Audio) => {
  Audio.currentTime = 0;
  Audio.play();
};

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const Audio = btn.querySelector("audio");
    const Audio_id = Audio.id;
    change_display(drum_name[Audio_id]);
    Play(Audio);
  });
});

const pads = ["Q", "W", "E", "A", "S", "D", "Z", "X", "C"];

document.addEventListener("keydown", (event) => {
  const key_to_upper = event.key.toUpperCase();
  if (pads.includes(key_to_upper)) {
    const tag = document.getElementById(`btn-${key_to_upper.toLowerCase()}`);
    tag.classList.add("active");
    setTimeout(() => {
      tag.classList.remove("active");
    }, 200);
    Play(document.getElementById(key_to_upper));
    change_display(drum_name[key_to_upper]);
  }
});

const change_display = (value) => {
  display.innerText = value;
};
