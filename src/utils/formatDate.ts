function fullfillWith0(value: string | number): string {
  if (typeof value === "number") {
    value = value.toString();
  }

  if (value.length === 1) {
    return `0${value}`;
  }

  return value;
}

// for ui purposes
export function formatDate(date: string | Date): string {
  let year, month, day;

  if (typeof date === "string") {
    [year, month, day] = date.split("-");
  } else {
    year = date.getFullYear();
    month = date.getMonth() + 1;
    day = date.getDate();
  }

  return `${fullfillWith0(day)}/${fullfillWith0(month)}/${year}`;
}

// for storing at the "be"
export function backendDate(date: string | Date): string {
  let year, month, day;

  if (typeof date === "string") {
    [day, month, year] = date.split("/");
  } else {
    year = date.getFullYear();
    month = date.getMonth() + 1;
    day = date.getDate();
  }

  return `${year}-${fullfillWith0(month)}-${fullfillWith0(day)}`;
}
