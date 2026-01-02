function truncateString(string, number) {
  if (string.length > number) {
    const truncatedString = string.slice(0, number);
    const cmpltString = truncatedString + "...";
    return cmpltString
  } else if (string.length <= number) {
    return string
  }
}
console.log(truncateString("ramsing", 4));
console.log(truncateString("hello", 5));
console.log(truncateString("hi", 4));
