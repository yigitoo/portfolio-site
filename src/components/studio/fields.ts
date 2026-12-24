/** Portredeki sıcaklık sırası, soğuktan sıcağa. İlki hizmetler sayfasının kapağı, sonrakiler sırayla beş hizmet. */
const LIGHT = "#f3eef6";
const DARK = "#200426";

export const fields = [
  { color: "#3a0f86", ink: LIGHT },
  { color: "var(--heat-blue)", ink: LIGHT },
  { color: "var(--heat-cyan)", ink: DARK },
  { color: "var(--heat-green)", ink: DARK },
  { color: "var(--heat-yellow)", ink: DARK },
  { color: "var(--heat-red)", ink: DARK },
];

export const cover = fields[0];
