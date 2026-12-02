"""Write Title, Author, Subject and Keywords into a Chrome-generated PDF.

Chrome only copies <title> into the PDF Info dictionary, so this script reads
<title> and the author/description/keywords <meta> tags from the HTML source
and appends them as a PDF incremental update (standard library only).

Usage: python3 set-metadata.py <source.html> <output.pdf>
"""
import html
import re
import sys


def meta(source, name):
    match = re.search(r'<meta name="%s" content="([^"]*)"' % name, source)
    return html.unescape(match.group(1)) if match else ""


def pdf_text(value):
    # UTF-16BE hex string with BOM keeps accents safe in every PDF reader.
    return "<FEFF" + value.encode("utf-16-be").hex().upper() + ">"


def main(html_path, pdf_path):
    source = open(html_path, encoding="utf-8").read()
    title = html.unescape(re.search(r"<title>(.*?)</title>", source, re.S).group(1).strip())
    fields = {
        "Title": title,
        "Author": meta(source, "author"),
        "Subject": meta(source, "description"),
        "Keywords": meta(source, "keywords"),
    }

    data = open(pdf_path, "rb").read()
    prev = int(re.findall(rb"startxref\s+(\d+)", data)[-1])
    trailer = re.findall(rb"trailer\s*<<(.*?)>>", data, re.S)[-1]
    size = int(re.search(rb"/Size (\d+)", trailer).group(1))
    root = re.search(rb"/Root (\d+ \d+ R)", trailer).group(1).decode()

    body = "".join("/%s %s\n" % (k, pdf_text(v)) for k, v in fields.items() if v)
    creation = re.search(rb"/CreationDate \(([^)]*)\)", data)
    if creation:
        body += "/CreationDate (%s)\n" % creation.group(1).decode()

    out = bytearray(data)
    if not out.endswith(b"\n"):
        out += b"\n"
    offset = len(out)
    out += ("%d 0 obj\n<<\n%s>>\nendobj\n" % (size, body)).encode("latin-1")
    xref = len(out)
    out += ("xref\n%d 1\n%010d 00000 n \n" % (size, offset)).encode()
    out += (
        "trailer\n<</Size %d\n/Root %s\n/Info %d 0 R\n/Prev %d>>\nstartxref\n%d\n%%%%EOF\n"
        % (size + 1, root, size, prev, xref)
    ).encode()
    open(pdf_path, "wb").write(out)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
