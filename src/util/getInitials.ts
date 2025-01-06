const getInitials = (fullName: string) => {
  const names = fullName.split(" ");
  return names.length > 1
    ? names[0].charAt(0).toUpperCase() +
        names[names.length - 1].charAt(0).toUpperCase()
    : names[0].charAt(0).toUpperCase();
};

export default getInitials;
