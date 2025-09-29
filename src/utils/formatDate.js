const formatDate = (unixTime) => {
  if (!unixTime || unixTime === 0) return null;

  const formated = new Date(unixTime * 1000);

  return formated.toLocaleTimeString("tr", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default formatDate;
