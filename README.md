# Office Break

Office Break is a frontend-only website for office workers who sit for long stretches. One session lasts about three minutes. It asks you to change position, look away from the screen, and do short desk stretches, so you can return to work with less stiffness.

The page generates music in the browser with the Web Audio API. No audio file and no backend are required.

## What a session includes

1. **Change position** — sit or stand tall, shift weight, march, then pump the ankles. The figure is drawn from the side so hip and knee angles stay readable. NHS sitting exercises include seated hip marching and ankle motion. Standing still is not treated as enough movement.
2. **Look far away** — look away from the screen for three 20-second holds, and blink. The American Academy of Ophthalmology advises looking up and away, and blinking often. This page only names a direction. It does not put targets on the screen.
3. **Desk stretches** — shoulder shrug and roll, head glide, chest opener, upper-body twist, side reach, and wrist bends. The figure switches to a front view for these shapes. Holds follow CCOHS, NHS, and Mayo Clinic advice: move gently, hold, do not bounce, stop if it hurts.

Choose **Standing** or **Seated** before you start. Use a stable chair without wheels if you stay seated.

Music stays in C major for the whole session: 68 BPM while changing position, 60 BPM while looking away, and 64 BPM during stretches. The bed is a quiet pad plus a sparse pentatonic phrase. A 2019 meta-analysis of music and stress found a trend toward larger effects for 60–80 BPM music. That is a relaxation cue, not a medical claim about this site.

## Safety

This is a movement prompt, not diagnosis or treatment. Stretch to mild tension, not pain. If you have a health condition, ask a clinician before using the sequence.

## Live site

The published frontend is at [https://bosprimigenious.github.io/office-break/](https://bosprimigenious.github.io/office-break/).

## How to run

From this folder, start any static file server. For example:

```sh
python3 -m http.server 8080
```

Then open [http://127.0.0.1:8080](http://127.0.0.1:8080) in a browser and press **Start session**. Browsers only allow generated sound after that click.

## Sources

- American Academy of Ophthalmology, [Computer usage and eye strain](https://www.aao.org/eye-health/tips-prevention/computer-usage) and [eye strain tips](https://www.aao.org/eye-health/tips-prevention/what-is-eye-strain)
- NHS, [Sitting exercises](https://www.nhs.uk/live-well/exercise/sitting-exercises/)
- CCOHS, [Office ergonomics: stretching at the workstation](https://www.ccohs.ca/oshanswers/ergonomics/office/stretching.html)
- Mayo Clinic, [Desk stretches](https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/office-stretches/art-20046041)
- Buckley et al., [The sedentary office](https://bjsm.bmj.com/content/49/21/1357), British Journal of Sports Medicine, 2015
- de Witte et al., music interventions and stress, Health Psychology Review, 2019

## License

MIT. See [LICENSE](LICENSE).
