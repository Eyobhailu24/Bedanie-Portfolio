"""Create a public CV, preserving layout and omitting third-party references."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import re
from lxml import etree

ROOT = Path(__file__).resolve().parent.parent
NS = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}
W = "{" + NS["w"] + "}"
REL = "{http://schemas.openxmlformats.org/package/2006/relationships}"
EMAIL = re.compile(r"[\w.+-]+@[\w.-]+\.[a-zA-Z]+")
private_emails = set()

with ZipFile(ROOT / "Resume.docx") as original:
    root = etree.fromstring(original.read("word/document.xml"))
    for row in root.findall(".//w:tr", NS):
        text = "".join(row.itertext())
        if text.startswith("References"):
            private_emails.update(EMAIL.findall(text))
            cells = row.findall("w:tc", NS)
            for cell in cells:
                for child in list(cell):
                    if child.tag != W + "tcPr":
                        cell.remove(child)
            for cell, value in zip(cells, ["References", "Available upon request."]):
                p = etree.SubElement(cell, W + "p")
                r = etree.SubElement(p, W + "r")
                etree.SubElement(r, W + "t").text = value
    for p in root.findall(".//w:p", NS):
        text = "".join(p.itertext())
        if "Contacts-" in text and "Manager" in text:
            private_emails.update(EMAIL.findall(text))
            p.getparent().remove(p)
    for t in root.findall(".//w:t", NS):
        if t.text and "Research and Strategy Developer" in t.text:
            t.text = t.text.replace("Present", "May 2026")

    xml = etree.tostring(root, xml_declaration=True, encoding="UTF-8", standalone=True)
    used_relationships = {value for element in root.iter() for key, value in element.attrib.items() if key.startswith("{http://schemas.openxmlformats.org/officeDocument/2006/relationships}")}
    rel_path = "word/_rels/document.xml.rels"
    relationships = etree.fromstring(original.read(rel_path))
    for rel in list(relationships):
        if rel.get("Type", "").endswith("/hyperlink") and rel.get("Id") not in used_relationships:
            relationships.remove(rel)
    rel_xml = etree.tostring(relationships, xml_declaration=True, encoding="UTF-8", standalone=True)
    replacements = {"word/document.xml": xml, rel_path: rel_xml}
    with ZipFile(ROOT / "public" / "bedanie-bulty-cv.docx", "w", ZIP_DEFLATED) as public:
        for entry in original.infolist():
            data = replacements.get(entry.filename, original.read(entry.filename))
            if entry.filename.endswith((".xml", ".rels")):
                decoded = data.decode("utf-8", errors="ignore")
                if any(email in decoded for email in private_emails):
                    raise ValueError("A third-party reference contact remains in " + entry.filename)
            public.writestr(entry, data)
print("Public CV created; Word XML and reference-contact removal verified.")
