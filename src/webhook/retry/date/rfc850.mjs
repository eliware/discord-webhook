function parseRfc850(value, currentDate) {
  const match = value.match(
    /^(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{2}:\d{2}:\d{2}) GMT$/,
  );
  if (!match) return null;
  const currentYear = currentDate.getUTCFullYear();
  let year = Math.floor(currentYear / 100) * 100 + Number(match[4]);
  const limit = new Date(currentDate);
  limit.setUTCFullYear(currentYear + 50);
  const candidate = Date.parse(`${match[2]} ${match[3]} ${year} ${match[5]} GMT`);
  if (candidate > limit.getTime()) year -= 100;
  return {
    weekday: match[1],
    day: Number(match[2]),
    month: match[3],
    year,
    time: match[5],
  };
}

export default parseRfc850;
