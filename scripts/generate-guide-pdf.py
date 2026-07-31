from __future__ import annotations

import json
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    KeepTogether,
    PageBreak,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
CONTENT_PATH = ROOT / "content" / "guide" / "it.json"
OUTPUT_PATH = (
    ROOT
    / "public"
    / "downloads"
    / "checklist-ristrutturazione-immobile-storico.pdf"
)

NAVY = colors.HexColor("#0F1923")
MIST = colors.HexColor("#F4F3F6")
SURFACE = colors.HexColor("#E9E6EC")
LILAC = colors.HexColor("#E2C2F2")
PURPLE = colors.HexColor("#713487")
GRAPHITE = colors.HexColor("#4D5259")
LINE = colors.HexColor("#C9C5CD")


def register_fonts() -> None:
    font_dir = Path("C:/Windows/Fonts")
    fonts = {
        "Arial": font_dir / "arial.ttf",
        "Arial-Bold": font_dir / "arialbd.ttf",
        "Georgia": font_dir / "georgia.ttf",
        "Georgia-Bold": font_dir / "georgiab.ttf",
        "Georgia-Italic": font_dir / "georgiai.ttf",
    }
    for name, path in fonts.items():
        if not path.exists():
            raise FileNotFoundError(f"Required font not found: {path}")
        pdfmetrics.registerFont(TTFont(name, str(path)))


def paragraph(text: str, style: ParagraphStyle) -> Paragraph:
    return Paragraph(text.replace("&", "&amp;"), style)


def make_styles() -> dict[str, ParagraphStyle]:
    base = getSampleStyleSheet()
    return {
        "brand": ParagraphStyle(
            "Brand",
            parent=base["Normal"],
            fontName="Georgia-Italic",
            fontSize=14,
            leading=17,
            textColor=PURPLE,
            spaceAfter=2,
        ),
        "descriptor": ParagraphStyle(
            "Descriptor",
            parent=base["Normal"],
            fontName="Arial-Bold",
            fontSize=6.8,
            leading=9,
            tracking=1.2,
            textColor=NAVY,
        ),
        "eyebrow": ParagraphStyle(
            "Eyebrow",
            parent=base["Normal"],
            fontName="Arial-Bold",
            fontSize=7.5,
            leading=10,
            tracking=1.5,
            textColor=PURPLE,
            spaceAfter=9,
        ),
        "cover_title": ParagraphStyle(
            "CoverTitle",
            parent=base["Title"],
            fontName="Georgia",
            fontSize=36,
            leading=37,
            textColor=NAVY,
            alignment=TA_LEFT,
            spaceAfter=18,
        ),
        "cover_description": ParagraphStyle(
            "CoverDescription",
            parent=base["Normal"],
            fontName="Arial",
            fontSize=12,
            leading=18,
            textColor=GRAPHITE,
            spaceAfter=16,
        ),
        "section_title": ParagraphStyle(
            "SectionTitle",
            parent=base["Heading1"],
            fontName="Georgia",
            fontSize=24,
            leading=26,
            textColor=NAVY,
            spaceAfter=10,
        ),
        "item_number": ParagraphStyle(
            "ItemNumber",
            parent=base["Normal"],
            fontName="Arial-Bold",
            fontSize=8,
            leading=10,
            textColor=PURPLE,
            spaceAfter=5,
        ),
        "item_title": ParagraphStyle(
            "ItemTitle",
            parent=base["Heading2"],
            fontName="Georgia",
            fontSize=17,
            leading=19,
            textColor=NAVY,
            spaceAfter=7,
        ),
        "body": ParagraphStyle(
            "Body",
            parent=base["BodyText"],
            fontName="Arial",
            fontSize=9,
            leading=13,
            textColor=GRAPHITE,
            spaceAfter=7,
        ),
        "box_title": ParagraphStyle(
            "BoxTitle",
            parent=base["Heading3"],
            fontName="Georgia-Bold",
            fontSize=9.5,
            leading=12,
            textColor=NAVY,
            spaceAfter=5,
        ),
        "list": ParagraphStyle(
            "List",
            parent=base["BodyText"],
            fontName="Arial",
            fontSize=7.8,
            leading=11,
            textColor=GRAPHITE,
            leftIndent=0,
            spaceAfter=2,
        ),
        "notice": ParagraphStyle(
            "Notice",
            parent=base["BodyText"],
            fontName="Arial",
            fontSize=8.2,
            leading=12,
            textColor=GRAPHITE,
        ),
        "footer": ParagraphStyle(
            "Footer",
            parent=base["Normal"],
            fontName="Arial",
            fontSize=6.8,
            leading=8,
            textColor=GRAPHITE,
        ),
        "cta": ParagraphStyle(
            "CTA",
            parent=base["BodyText"],
            fontName="Arial-Bold",
            fontSize=10,
            leading=14,
            textColor=NAVY,
        ),
    }


def make_list(items: list[str], styles: dict[str, ParagraphStyle]) -> list[Paragraph]:
    return [paragraph(f"[ ] {item}", styles["list"]) for item in items]


def item_block(item: dict, styles: dict[str, ParagraphStyle]) -> KeepTogether:
    questions = [
        paragraph("Domande utili", styles["box_title"]),
        *make_list(item["questions"], styles),
    ]
    materials = [
        paragraph("Materiali da cercare", styles["box_title"]),
        *make_list(item["materials"], styles),
    ]
    boxes = Table(
        [[questions, materials]],
        colWidths=[84 * mm, 84 * mm],
        hAlign="LEFT",
        style=TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), SURFACE),
                ("BOX", (0, 0), (-1, -1), 0.5, LINE),
                ("INNERGRID", (0, 0), (-1, -1), 0.5, LINE),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 8),
                ("RIGHTPADDING", (0, 0), (-1, -1), 8),
                ("TOPPADDING", (0, 0), (-1, -1), 8),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
            ]
        ),
    )
    return KeepTogether(
        [
            paragraph(item["number"], styles["item_number"]),
            paragraph(item["title"], styles["item_title"]),
            paragraph(item["introduction"], styles["body"]),
            Spacer(1, 3 * mm),
            boxes,
            Spacer(1, 11 * mm),
        ]
    )


def draw_page(canvas, doc) -> None:
    width, _ = A4
    canvas.saveState()
    canvas.setFillColor(MIST)
    canvas.rect(0, 0, width, A4[1], stroke=0, fill=1)
    canvas.setStrokeColor(LINE)
    canvas.setLineWidth(0.5)
    canvas.line(20 * mm, 16 * mm, width - 20 * mm, 16 * mm)
    canvas.setFont("Arial", 6.8)
    canvas.setFillColor(GRAPHITE)
    canvas.drawString(20 * mm, 10 * mm, "Adriana Napolitano - Architettura e restauro")
    canvas.drawRightString(
        width - 20 * mm,
        10 * mm,
        f"Checklist informativa - {canvas.getPageNumber():02d}",
    )
    canvas.restoreState()


def build_pdf() -> None:
    register_fonts()
    content = json.loads(CONTENT_PATH.read_text(encoding="utf-8"))
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)

    doc = BaseDocTemplate(
        str(OUTPUT_PATH),
        pagesize=A4,
        leftMargin=20 * mm,
        rightMargin=20 * mm,
        topMargin=20 * mm,
        bottomMargin=23 * mm,
        title=content["title"],
        author="Adriana Napolitano",
        subject="Checklist informativa per immobili storici",
        creator="Vincenzo Meccariello",
    )
    frame = Frame(
        doc.leftMargin,
        doc.bottomMargin,
        doc.width,
        doc.height,
        id="content",
        leftPadding=0,
        rightPadding=0,
        topPadding=0,
        bottomPadding=0,
    )
    doc.addPageTemplates([PageTemplate(id="main", frames=[frame], onPage=draw_page)])

    styles = make_styles()
    story = [
        Spacer(1, 10 * mm),
        paragraph("Adriana Napolitano", styles["brand"]),
        paragraph("ARCHITETTURA E RESTAURO", styles["descriptor"]),
        Spacer(1, 28 * mm),
        paragraph(content["eyebrow"].upper(), styles["eyebrow"]),
        paragraph(content["title"], styles["cover_title"]),
        paragraph(content["description"], styles["cover_description"]),
        Spacer(1, 16 * mm),
        Table(
            [[paragraph(content["disclaimer"], styles["notice"])]],
            colWidths=[doc.width],
            style=TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, -1), LILAC),
                    ("LEFTPADDING", (0, 0), (-1, -1), 12),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 12),
                    ("TOPPADDING", (0, 0), (-1, -1), 10),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 10),
                ]
            ),
        ),
        Spacer(1, 18 * mm),
        paragraph(
            "Versione dimostrativa per portfolio. La pagina web resta la versione accessibile primaria.",
            styles["footer"],
        ),
        PageBreak(),
        paragraph("COME USARE LA GUIDA", styles["eyebrow"]),
        paragraph(content["introduction"]["title"], styles["section_title"]),
    ]
    for text in content["introduction"]["paragraphs"]:
        story.append(paragraph(text, styles["body"]))
    story.append(Spacer(1, 11 * mm))

    for index, item in enumerate(content["items"]):
        story.append(item_block(item, styles))
        if index in {1, 3, 5, 7}:
            story.append(PageBreak())

    story.extend(
        [
            PageBreak(),
            Spacer(1, 22 * mm),
            paragraph("IL PROSSIMO PASSAGGIO", styles["eyebrow"]),
            paragraph(content["closing"]["title"], styles["section_title"]),
            paragraph(content["closing"]["description"], styles["cover_description"]),
            Spacer(1, 10 * mm),
            Table(
                [
                    [
                        paragraph(
                            "Racconta il tuo immobile su:<br/>"
                            "Pagina Contatti del sito<br/><br/>"
                            "E-mail: napolitano.adriana@virgilio.it",
                            styles["cta"],
                        )
                    ]
                ],
                colWidths=[doc.width],
                style=TableStyle(
                    [
                        ("BACKGROUND", (0, 0), (-1, -1), LILAC),
                        ("LEFTPADDING", (0, 0), (-1, -1), 14),
                        ("RIGHTPADDING", (0, 0), (-1, -1), 14),
                        ("TOPPADDING", (0, 0), (-1, -1), 14),
                        ("BOTTOMPADDING", (0, 0), (-1, -1), 14),
                    ]
                ),
            ),
            Spacer(1, 22 * mm),
            paragraph("FONTI DA CONSULTARE SUL CASO REALE", styles["eyebrow"]),
            paragraph(
                "Normattiva, Decreto legislativo 42/2004. "
                "Soprintendenza competente per territorio. "
                "Sportello Unico Edilizia del Comune competente.",
                styles["body"],
            ),
            paragraph(
                "Contenuto informativo generale, aggiornato il 31 luglio 2026. "
                "Non sostituisce verifiche tecniche, amministrative, fiscali o legali.",
                styles["notice"],
            ),
        ]
    )

    doc.build(story)


if __name__ == "__main__":
    build_pdf()
    print(OUTPUT_PATH)
