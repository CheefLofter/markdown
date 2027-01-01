import { escapeHTML } from "./escaper.js";
export function fxParser(text) {
  let safeText = escapeHTML(text);
  let src = safeText.trim().split("");
  let fHTML = "";
  src.unshift(" ");
  src.push(" ");
  while (src.length > 0) {
    let boldElement = "";
    let italicElement = "";
    let codeElement = "";
    let markElement = "";
    if (src[0] == " " && src[1] == "*" && src[2] == "*") {
      fHTML += src.shift();
      src.shift();
      src.shift();
      while (src.length > 0 && !(src[0] === "*" && src[1] === "*")) {
        boldElement += src[0];
        src.shift();
      }
      if (src[0] == "*" && src[1] == "*" && src[2] == " ") {
        src.shift();
        src.shift();
        fHTML += `<b>${boldElement}</b>`;
      } else {
        fHTML += "**" + boldElement;
      }
    } else if (src[0] == " " && src[1] == "*") {
      fHTML += src.shift();
      src.shift();
      while (src.length > 0 && src[0] != "*") {
        italicElement += src[0];
        src.shift();
      }
      if (src[0] == "*" && src[1] == " ") {
        src.shift();
        fHTML += `<i>${italicElement}</i>`;
      } else {
        fHTML += "*" + italicElement;
      }
    } else if (src[0] == " " && src[1] == "`") {
      fHTML += src.shift();
      src.shift();
      while (src.length > 0 && src[0] != "`") {
        codeElement += src[0];
        src.shift();
      }
      if (src[0] == "`" && src[1] == " ") {
        src.shift();
        fHTML += `<code>${codeElement}</code>`;
      } else {
        fHTML += "`" + codeElement;
      }
    } else if (src[0] == " " && src[1] == "=" && src[2] == "=") {
      fHTML += src.shift();
      src.shift();
      src.shift();
      while (src.length > 0 && !(src[0] === "=" && src[1] === "=")) {
        markElement += src[0];
        src.shift();
      }
      if (src[0] == "=" && src[1] == "=" && src[2] == " ") {
        src.shift();
        src.shift();
        fHTML += `<mark>${markElement}</mark>`;
      } else {
        fHTML += "==" + markElement;
      }
    } else {
      fHTML += src.shift();
    }
  }
  return fHTML;
}
