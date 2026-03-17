function printPattern(n) {
  for (let i = 1; i <= n; i++) {
    let spaces = " ".repeat(n - i);

    if (i === 1) {
      console.log(spaces + "*");
    } else {
      let gap = " ".repeat(2 * i - 3);
      console.log(spaces + "*" + gap + "*");
    }
  }

  for (let i = n - 1; i >= 1; i--) {
    let spaces = " ".repeat(n - i);

    if (i === 1) {
      console.log(spaces + "*");
    } else {
      let gap = " ".repeat(2 * i - 3);
      console.log(spaces + "*" + gap + "*");
    }
  }
}

printPattern(5);
