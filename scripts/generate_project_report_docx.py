from pathlib import Path

from docx import Document
from docx.shared import Inches


def add_markdown_line(doc: Document, line: str) -> None:
    stripped = line.strip()

    if not stripped:
        doc.add_paragraph("")
        return

    if stripped.startswith("## "):
        doc.add_heading(stripped[3:].strip(), level=1)
        return

    if stripped.startswith("### "):
        doc.add_heading(stripped[4:].strip(), level=2)
        return

    if stripped.startswith("1. ") or stripped.startswith("2. ") or stripped.startswith("3. ") or stripped.startswith("4. ") or stripped.startswith("5. ") or stripped.startswith("6. ") or stripped.startswith("7. ") or stripped.startswith("8. ") or stripped.startswith("9. "):
        doc.add_paragraph(stripped, style="List Number")
        return

    doc.add_paragraph(stripped)


def main() -> None:
    root = Path(__file__).resolve().parents[1]
    report_md = root / "docs" / "project_report"
    output_docx = root / "docs" / "Traffic_Management_System_Project_Report.docx"

    er_image = root / "docs" / "image" / "project_report" / "1775376469044.png"
    mapping_image = root / "docs" / "image" / "project_report" / "1775376481897.png"

    lines = report_md.read_text(encoding="utf-8").splitlines()

    doc = Document()

    in_code_block = False

    for line in lines:
        stripped = line.strip()

        if stripped.startswith("```"):
            in_code_block = not in_code_block
            continue

        if in_code_block:
            continue

        add_markdown_line(doc, line)

        if stripped == "### 4.2 ER Diagram (Conceptual, Chen style mapping equivalent)" and er_image.exists():
            doc.add_paragraph("Figure 1: ER Diagram")
            doc.add_picture(str(er_image), width=Inches(6.2))

        if stripped == "### 4.4 Relational Mapping Diagram (Table-level, like reference mapping image)" and mapping_image.exists():
            doc.add_paragraph("Figure 2: Relational Mapping Diagram")
            doc.add_picture(str(mapping_image), width=Inches(6.2))

    doc.save(output_docx)
    print(f"Generated: {output_docx}")


if __name__ == "__main__":
    main()
