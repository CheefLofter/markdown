import { escapeURL } from "./escaper.js";
import { tokenizer, TokenType } from "./tokenizer.js";
import { fxParser } from "./fx_parser.js";

export function convertToHTML(text) {
  return text.split(/\r?\n/).map(parser).join("\n");
}
function parser(line) {
  const token = tokenizer(line);
  switch (token.type) {
    case TokenType.H1:
      return `<h1>${fxParser(token.value[0])}</h1>`;
    case TokenType.H2:
      return `<h2>${fxParser(token.value[0])}</h2>`;
    case TokenType.H3:
      return `<h3>${fxParser(token.value[0])}</h3>`;
    case TokenType.H4:
      return `<h4>${fxParser(token.value[0])}</h4>`;
    case TokenType.H5:
      return `<h5>${fxParser(token.value[0])}</h5>`;
    case TokenType.H6:
      return `<h6>${fxParser(token.value[0])}</h6>`;
    case TokenType.URL:
      return `<a href="${escapeURL(token.value[0])}">${fxParser(token.value[1])}</a>`;
    case TokenType.Img:
      return `<img src="${escapeURL(token.value[0])}" alt="${fxParser(token.value[1])}">`;
    case TokenType.Text:
      return `<p>${fxParser(line)}</p>`;
    case TokenType.Seperator:
      return `<hr>`;
    case TokenType.Emptyline:
      return `<br><br>`;
    case TokenType.Uoli:
      return `<ul><li>${fxParser(token.value[0])}</li></ul>`;
    case TokenType.Oli:
      return `<ol start="${fxParser(token.value[0])}"><li>${fxParser(token.value[1])}</li></ol>`;
    case TokenType.Empty:
      return "";
    default:
      throw new Error(`Unknown token type: ${token.type}`);
  }
}
