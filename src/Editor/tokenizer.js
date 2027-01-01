export var TokenType;
((TokenType) => {
  TokenType[TokenType["H1"] = 0] = "H1";
  TokenType[TokenType["H2"] = 1] = "H2";
  TokenType[TokenType["H3"] = 2] = "H3";
  TokenType[TokenType["H4"] = 3] = "H4";
  TokenType[TokenType["H5"] = 4] = "H5";
  TokenType[TokenType["H6"] = 5] = "H6";
  TokenType[TokenType["URL"] = 6] = "URL";
  TokenType[TokenType["Text"] = 7] = "Text";
  TokenType[TokenType["Seperator"] = 8] = "Seperator";
  TokenType[TokenType["Uoli"] = 9] = "Uoli";
  TokenType[TokenType["Oli"] = 10] = "Oli";
  TokenType[TokenType["Emptyline"] = 11] = "Emptyline";
  TokenType[TokenType["Img"] = 12] = "Img";
  TokenType[TokenType["Empty"] = 13] = "Empty";
})(TokenType ||= {});
export function tokenizer(line) {
  const Tokens = [];
  if (line == "") {
    return { type: 13 /* Empty */, value: [""] };
  }
  if (line.trim() == "---" || line.trim() == "***" || line.trim() == "___") {
    return { type: 8 /* Seperator */, value: [""] };
  } else if (line.trim() == "emp") {
    return { type: 11 /* Emptyline */, value: [""] };
  }
  let src = line.trim().split(" ");
  if (src[0] == "#") {
    src.shift();
    return { type: 0 /* H1 */, value: [src.join(" ")] };
  } else if (src[0] == "##") {
    src.shift();
    return { type: 1 /* H2 */, value: [src.join(" ")] };
  } else if (src[0] == "###") {
    src.shift();
    return { type: 2 /* H3 */, value: [src.join(" ")] };
  } else if (src[0] == "####") {
    src.shift();
    return { type: 3 /* H4 */, value: [src.join(" ")] };
  } else if (src[0] == "#####") {
    src.shift();
    return { type: 4 /* H5 */, value: [src.join(" ")] };
  } else if (src[0] == "######") {
    src.shift();
    return { type: 5 /* H6 */, value: [src.join(" ")] };
  } else if (src[0] == "-") {
    src.shift();
    return { type: 9 /* Uoli */, value: [src.join(" ")] };
  }
  let split = src[0].split("");
  if (split[split.length - 1] == "." || split[split.length - 1] == ")") {
    let list_key = split.join("").slice(0, split.length - 1);
    if (!isNaN(Number(list_key))) {
      src.shift();
      return { type: 10 /* Oli */, value: [list_key, src.join(" ")] };
    }
  }
  src = line.trim().split("");
  if (src[0] == "!") {
    if (src[src.length - 1] != ")") {
      return { type: 7 /* Text */, value: [line] };
    }
    src.shift();
    let link = "";
    let dText = "";
    let roundbrak = [false, false];
    let boxbrack = [false, false];
    if (src[0] == "[") {
      src.shift();
      boxbrack[0] = true;
      while (src[0] != "]" && src.length > 0) {
        dText += src[0];
        src.shift();
      }
      if (src[0] == "]") {
        boxbrack[1] = true;
        src.shift();
      } else {
        console.log("here");
        return { type: 7 /* Text */, value: [line] };
      }
    }
    if (src[0] == "(") {
      src.shift();
      roundbrak[0] = true;
      while (src[0] != ")" && src.length > 0) {
        link += src[0];
        src.shift();
      }
      if (src[0] == ")" && src.length == 1) {
        roundbrak[1] = true;
        src.shift();
      } else {
        return { type: 7 /* Text */, value: [line] };
      }
    }
    if (roundbrak[0] && roundbrak[1] && boxbrack[0] && boxbrack[1]) {
      return { type: 12 /* Img */, value: [link, dText] };
    } else {
      return { type: 7 /* Text */, value: [line] };
    }
  }
  if (src[0] == "[") {
    let link = "";
    let dText = "";
    let roundbrak = [false, true];
    let boxbrack = [true, false];
    src.shift();
    while (src[0] != "]" && src.length > 0) {
      dText += src[0];
      src.shift();
    }
    if (src[0] == "]") {
      boxbrack[1] = true;
      src.shift();
    } else {
      return { type: 7 /* Text */, value: [line] };
    }
    if (src[0] == "(") {
      src.shift();
      roundbrak[0] = true;
      while (src[0] != ")" && src.length > 1) {
        link += src[0];
        src.shift();
      }
      if (src[0] == ")" && src.length == 1) {
        roundbrak[1] = true;
        src.shift();
      } else {
        return { type: 7 /* Text */, value: [line] };
      }
    }
    if (roundbrak[0] && roundbrak[1] && boxbrack[0] && boxbrack[1]) {
      return { type: 6 /* URL */, value: [link, dText] };
    } else {
      return { type: 7 /* Text */, value: [line] };
    }
  } else {
    return { type: 7 /* Text */, value: [line] };
  }
}
