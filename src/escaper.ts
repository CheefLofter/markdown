// to do
// 
// remove these
//
// &	&amp;
// <	&lt;
// >	&gt;
// "	&quot;
// '	&#39;
//
// remove links eg (javascript:alert('xss'))/ remove these
//
// &	&amp;
// <	&lt;
// >	&gt;
// "	&quot;
// '	&#39;
//
// remove links eg (javascript:alert('xss'))
// only allow http, https, mailto
// only allow http, https, mailto


function escapeHTML(text: string): string {

    let safeText = ""
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        switch (char) {
            case '&':
                safeText += '&amp;';
                break;
            case '<':
                safeText += '&lt;';
                break;
            case '>':
                safeText += '&gt;';
                break;
            case '"':
                safeText += '&quot;';
                break;
            case "'":
                safeText += '&#39;';
                break;
            default:
                safeText += char;
        }
    }
    return safeText;
}

function escapeURL(url: string | undefined): string {

    if (url && (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('mailto:'))) {
        return escapeHTML(url);
    } else {
        return '#';
    }

}

export { escapeHTML, escapeURL };