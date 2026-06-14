export const today = () => new Date().toISOString().slice(0, 10);

export const formatDate = (date) => {
  if (!date) return "";
  return new Date(date).toISOString().slice(0, 10);
};

export const groupByDate = (items, dateKey, countKey = null) => {
  const map = {};
  items.forEach((item) => {
    const d = formatDate(item[dateKey]);
    const value = countKey ? Number(item[countKey] || 0) : 1;
    map[d] = (map[d] || 0) + value;
  });
  return Object.keys(map)
    .sort()
    .map((date) => ({ date, count: map[date] }));
};
